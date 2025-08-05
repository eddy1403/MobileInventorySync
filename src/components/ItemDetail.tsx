import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Minus,
  Edit,
  MapPin,
  Trash2,
  Save,
  ArrowLeft,
} from "lucide-react";

interface ItemDetailProps {
  item?: ItemType;
  isNewItem?: boolean;
  onSave?: (item: ItemType) => void;
  onBack?: () => void;
}

interface ItemType {
  id?: string;
  name: string;
  sku: string;
  description: string;
  quantity: number;
  location: string;
  category: string;
  price: number;
  lastUpdated: string;
  image?: string;
}

const ItemDetail = ({
  item,
  isNewItem = false,
  onSave,
  onBack,
}: ItemDetailProps) => {
  const defaultItem: ItemType = {
    name: "",
    sku: "",
    description: "",
    quantity: 0,
    location: "Warehouse A",
    category: "Uncategorized",
    price: 0,
    lastUpdated: new Date().toISOString(),
  };

  const [currentItem, setCurrentItem] = useState<ItemType>(item || defaultItem);
  const [isEditing, setIsEditing] = useState(isNewItem);
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setCurrentItem({ ...currentItem, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setCurrentItem({ ...currentItem, [name]: value });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentItem({ ...currentItem, [name]: parseFloat(value) });
  };

  const handleSave = () => {
    const updatedItem = {
      ...currentItem,
      lastUpdated: new Date().toISOString(),
    };
    if (onSave) onSave(updatedItem);
    setIsEditing(false);
  };

  const handleUpdateQuantity = (isAdd: boolean) => {
    const updatedQuantity = isAdd
      ? currentItem.quantity + quantityToAdd
      : Math.max(0, currentItem.quantity - quantityToAdd);

    setCurrentItem({
      ...currentItem,
      quantity: updatedQuantity,
      lastUpdated: new Date().toISOString(),
    });
    setIsUpdateDialogOpen(false);
    if (onSave) onSave({ ...currentItem, quantity: updatedQuantity });
  };

  return (
    <div className="bg-background p-4 md:p-6 w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">
            {isNewItem ? "New Item" : currentItem.name}
          </h1>
        </div>
        <div className="flex gap-2">
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" /> Edit
            </Button>
          ) : (
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" /> Save
            </Button>
          )}
        </div>
      </div>
      <Tabs defaultValue="details">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Item Information</CardTitle>
              <CardDescription>View and edit item details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={currentItem.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    name="sku"
                    value={currentItem.sku}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={currentItem.description}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    disabled={!isEditing}
                    value={currentItem.category}
                    onValueChange={(value) =>
                      handleSelectChange("category", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Uncategorized">
                        Uncategorized
                      </SelectItem>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Furniture">Furniture</SelectItem>
                      <SelectItem value="Office Supplies">
                        Office Supplies
                      </SelectItem>
                      <SelectItem value="Raw Materials">
                        Raw Materials
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    value={currentItem.price}
                    onChange={handleNumberChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>Update quantity and location</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Current Quantity</p>
                  <p className="text-3xl font-bold">{currentItem.quantity}</p>
                </div>
                <div className="flex gap-2">
                  <Dialog
                    open={isUpdateDialogOpen}
                    onOpenChange={setIsUpdateDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Plus className="mr-2 h-4 w-4" /> Add Stock
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Inventory</DialogTitle>
                        <DialogDescription>
                          Enter the quantity to add to inventory
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <Label htmlFor="add-quantity">Quantity to Add</Label>
                        <Input
                          id="add-quantity"
                          type="number"
                          min="1"
                          value={quantityToAdd}
                          onChange={(e) =>
                            setQuantityToAdd(parseInt(e.target.value) || 1)
                          }
                          className="mt-2"
                        />
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setIsUpdateDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button onClick={() => handleUpdateQuantity(true)}>
                          Add Inventory
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Minus className="mr-2 h-4 w-4" /> Remove Stock
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Remove Inventory</DialogTitle>
                        <DialogDescription>
                          Enter the quantity to remove from inventory
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <Label htmlFor="remove-quantity">
                          Quantity to Remove
                        </Label>
                        <Input
                          id="remove-quantity"
                          type="number"
                          min="1"
                          max={currentItem.quantity}
                          value={quantityToAdd}
                          onChange={(e) =>
                            setQuantityToAdd(parseInt(e.target.value) || 1)
                          }
                          className="mt-2"
                        />
                      </div>
                      <DialogFooter>
                        <Button variant="outline">Cancel</Button>
                        <Button
                          variant="destructive"
                          onClick={() => handleUpdateQuantity(false)}
                        >
                          Remove Inventory
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {isEditing ? (
                    <Select
                      value={currentItem.location}
                      onValueChange={(value) =>
                        handleSelectChange("location", value)
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Warehouse A">Warehouse A</SelectItem>
                        <SelectItem value="Warehouse B">Warehouse B</SelectItem>
                        <SelectItem value="Store Front">Store Front</SelectItem>
                        <SelectItem value="Shipping Area">
                          Shipping Area
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <span>{currentItem.location}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="articles">
          <Card>
            <CardHeader>
              <CardTitle>Related Articles</CardTitle>
              <CardDescription>
                Documentation and articles for this item
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">Installation Guide</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Step-by-step installation instructions for{" "}
                        {currentItem.name || "this item"}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">Guide</Badge>
                        <Badge variant="outline">PDF</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">Safety Data Sheet</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Safety information and handling procedures
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">Safety</Badge>
                        <Badge variant="outline">Required</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">Maintenance Schedule</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Recommended maintenance intervals and procedures
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">Maintenance</Badge>
                        <Badge variant="outline">Schedule</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">Warranty Information</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Warranty terms and claim procedures
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">Warranty</Badge>
                        <Badge variant="outline">Legal</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Item History</CardTitle>
              <CardDescription>Recent activity for this item</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Quantity Updated</p>
                      <p className="text-sm text-muted-foreground">
                        Changed from 15 to {currentItem.quantity}
                      </p>
                    </div>
                    <Badge>Today</Badge>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Item Created</p>
                      <p className="text-sm text-muted-foreground">
                        Initial inventory: 15
                      </p>
                    </div>
                    <Badge variant="outline">Yesterday</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      {!isNewItem && (
        <div className="mt-6">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Item
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  item from the inventory database.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
      <div className="w-[191px] h-[48px]"></div>
    </div>
  );
};

export default ItemDetail;
