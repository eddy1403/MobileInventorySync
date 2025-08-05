import React, { useState, useEffect } from "react";
import { CheckCircle, CloudOff, RefreshCw, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface SyncStatusProps {
  isOnline?: boolean;
  lastSyncTime?: Date;
  pendingChanges?: number;
  syncProgress?: number;
  onSyncClick?: () => void;
  syncConflicts?: Array<{
    id: string;
    itemName: string;
    localChange: string;
    serverChange: string;
  }>;
}

const SyncStatus = ({
  isOnline = true,
  lastSyncTime = new Date(),
  pendingChanges = 0,
  syncProgress = 0,
  onSyncClick = () => {},
  syncConflicts = [],
}: SyncStatusProps) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [showConflictDialog, setShowConflictDialog] = useState(false);
  const [selectedResolution, setSelectedResolution] = useState<
    Record<string, "local" | "server" | "merge">
  >({});

  useEffect(() => {
    // Initialize conflict resolutions
    if (syncConflicts.length > 0) {
      const initialResolutions: Record<string, "local" | "server" | "merge"> =
        {};
      syncConflicts.forEach((conflict) => {
        initialResolutions[conflict.id] = "local";
      });
      setSelectedResolution(initialResolutions);
      setShowConflictDialog(true);
    }
  }, [syncConflicts]);

  const handleSyncClick = () => {
    setIsSyncing(true);
    onSyncClick();

    // Simulate sync completion after 2 seconds
    setTimeout(() => {
      setIsSyncing(false);
    }, 2000);
  };

  const handleResolveConflicts = () => {
    // Here you would handle the conflict resolution
    console.log("Resolving conflicts with:", selectedResolution);
    setShowConflictDialog(false);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hr ago`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  };

  return (
    <div className="flex items-center justify-between p-3 bg-background border rounded-md shadow-sm w-full">
      <div className="flex items-center space-x-2">
        {isOnline ? (
          <CheckCircle className="h-5 w-5 text-green-500" />
        ) : (
          <CloudOff className="h-5 w-5 text-amber-500" />
        )}
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">
              {isOnline ? "Online" : "Offline"}
            </span>
            <Badge
              variant={pendingChanges > 0 ? "destructive" : "secondary"}
              className="text-xs"
            >
              {pendingChanges} pending
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Last sync: {formatTimeAgo(lastSyncTime)}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {isSyncing && (
          <div className="w-24">
            <Progress value={syncProgress} className="h-2" />
          </div>
        )}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                onClick={handleSyncClick}
                disabled={!isOnline || isSyncing}
                className="flex items-center space-x-1"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isSyncing ? "animate-spin" : ""}`}
                />
                <span>{isSyncing ? "Syncing..." : "Sync Now"}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {!isOnline
                ? "Cannot sync while offline"
                : "Sync data with server"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Conflict Resolution Dialog */}
      <Dialog open={showConflictDialog} onOpenChange={setShowConflictDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Sync Conflicts Detected</DialogTitle>
            <DialogDescription>
              Please resolve the following conflicts to complete
              synchronization.
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[300px] overflow-y-auto space-y-4 py-2">
            {syncConflicts.map((conflict) => (
              <div key={conflict.id} className="border rounded-md p-3">
                <h4 className="font-medium">{conflict.itemName}</h4>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                  <div className="p-2 bg-muted rounded">
                    <p className="font-medium">Local Change</p>
                    <p>{conflict.localChange}</p>
                  </div>
                  <div className="p-2 bg-muted rounded">
                    <p className="font-medium">Server Change</p>
                    <p>{conflict.serverChange}</p>
                  </div>
                </div>
                <div className="mt-2 flex space-x-2">
                  <Button
                    size="sm"
                    variant={
                      selectedResolution[conflict.id] === "local"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setSelectedResolution({
                        ...selectedResolution,
                        [conflict.id]: "local",
                      })
                    }
                    className="flex-1"
                  >
                    Keep Local
                  </Button>
                  <Button
                    size="sm"
                    variant={
                      selectedResolution[conflict.id] === "server"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setSelectedResolution({
                        ...selectedResolution,
                        [conflict.id]: "server",
                      })
                    }
                    className="flex-1"
                  >
                    Keep Server
                  </Button>
                  <Button
                    size="sm"
                    variant={
                      selectedResolution[conflict.id] === "merge"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setSelectedResolution({
                        ...selectedResolution,
                        [conflict.id]: "merge",
                      })
                    }
                    className="flex-1"
                  >
                    Merge
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConflictDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleResolveConflicts}>Apply Resolutions</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SyncStatus;
