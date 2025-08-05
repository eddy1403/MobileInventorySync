import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  QrCode,
  Flashlight,
  FlashlightOff,
  Keyboard,
  RotateCcw,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ScannerProps {
  onItemScanned?: (itemCode: string) => void;
  isOnline?: boolean;
}

const Scanner = ({
  onItemScanned = () => {},
  isOnline = true,
}: ScannerProps) => {
  const [activeTab, setActiveTab] = useState("camera");
  const [flashOn, setFlashOn] = useState(false);
  const [manualCode, setManualCode] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [scanHistory, setScanHistory] = useState<
    Array<{ code: string; timestamp: Date }>
  >([]);

  // Simulate camera scanning
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (scanning) {
      timer = setTimeout(() => {
        const mockBarcode = `ITEM-${Math.floor(Math.random() * 10000)}`;
        setScanResult(mockBarcode);
        setScanning(false);
        setShowResult(true);
        addToHistory(mockBarcode);
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [scanning]);

  const startScanning = () => {
    setScanning(true);
    setScanResult(null);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) {
      setScanResult(manualCode);
      setShowResult(true);
      addToHistory(manualCode);
      setManualCode("");
    }
  };

  const addToHistory = (code: string) => {
    setScanHistory((prev) => [
      { code, timestamp: new Date() },
      ...prev.slice(0, 9),
    ]);
  };

  const handleConfirmScan = () => {
    if (scanResult) {
      onItemScanned(scanResult);
      setShowResult(false);
    }
  };

  const handleHistoryItemClick = (code: string) => {
    setScanResult(code);
    setShowResult(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-background">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Item Scanner</CardTitle>
            <Badge
              variant={isOnline ? "default" : "outline"}
              className={isOnline ? "bg-green-500" : "text-red-500"}
            >
              {isOnline ? "Online" : "Offline"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 mb-4">
              <TabsTrigger value="camera" className="flex items-center gap-2">
                <Camera className="h-4 w-4" /> Camera
              </TabsTrigger>
              <TabsTrigger value="manual" className="flex items-center gap-2">
                <Keyboard className="h-4 w-4" /> Manual Entry
              </TabsTrigger>
            </TabsList>

            <TabsContent value="camera" className="space-y-4">
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                {scanning ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      className="w-full h-1 bg-primary opacity-75"
                      animate={{ y: [0, 300, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="text-white mt-4">Scanning...</div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <QrCode className="h-24 w-24 text-gray-400" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-48 border-2 border-primary rounded-lg" />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setFlashOn(!flashOn)}
                >
                  {flashOn ? (
                    <FlashlightOff className="h-4 w-4" />
                  ) : (
                    <Flashlight className="h-4 w-4" />
                  )}
                </Button>

                <Button
                  onClick={startScanning}
                  disabled={scanning}
                  className="px-8"
                >
                  {scanning ? "Scanning..." : "Scan Now"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              <form onSubmit={handleManualSubmit} className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter item code or SKU"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={!manualCode.trim()}>
                    Submit
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>

          {scanHistory.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Recent Scans</h3>
              <ScrollArea className="h-40">
                <div className="space-y-2">
                  {scanHistory.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-2 rounded-md hover:bg-accent cursor-pointer"
                      onClick={() => handleHistoryItemClick(item.code)}
                    >
                      <div className="font-mono">{item.code}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>

        {!isOnline && (
          <CardFooter>
            <Alert variant="destructive" className="w-full">
              <AlertDescription>
                You are currently offline. Scanned items will be stored locally
                and synced when connection is restored.
              </AlertDescription>
            </Alert>
          </CardFooter>
        )}
      </Card>

      <Dialog open={showResult} onOpenChange={setShowResult}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Result</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                <QrCode className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{scanResult}</h3>
            </div>
            <p className="text-center text-muted-foreground">
              {isOnline
                ? "Looking up item in database..."
                : "Item will be processed when online"}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResult(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmScan} className="gap-2">
              <Check className="h-4 w-4" /> Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Scanner;
