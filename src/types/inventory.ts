export interface InventoryItem {
  id: number;
  name: string;
  description: string | null;
  quantity: number;
  price: number;
  imageUrl: string | null;
  createdAt: string;
}

export interface InventoryFormData {
  name: string;
  description: string;
  quantity: number;
  price: number;
  imageUrl: string;
}
