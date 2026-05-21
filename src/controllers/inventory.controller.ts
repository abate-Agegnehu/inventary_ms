import { inventoryService } from "@/services/inventory.service";
import { NextResponse } from "next/server";
import { deleteImage } from "@/lib/cloudinary";

export class InventoryController {
  async getAll() {
    try {
      const items = await inventoryService.getAll();
      return NextResponse.json(items);
    } catch (error) {
      console.error("Controller Error (getAll):", error);
      return NextResponse.json({ 
        error: "Failed to fetch inventory", 
        details: error instanceof Error ? error.message : String(error) 
      }, { status: 500 });
    }
  }

  async create(req: Request) {
    try {
      const body = await req.json();
      const newItem = await inventoryService.create(body);
      return NextResponse.json(newItem, { status: 201 });
    } catch (error) {
      console.error("Controller Error (create):", error);
      return NextResponse.json({ 
        error: "Failed to create inventory item", 
        details: error instanceof Error ? error.message : String(error) 
      }, { status: 500 });
    }
  }

  async update(req: Request, id: number) {
    try {
      const body = await req.json();
      
      // If image is being updated, delete the old one
      if (body.imageUrl) {
        const oldItem = await inventoryService.getById(id);
        if (oldItem?.imageUrl && oldItem.imageUrl !== body.imageUrl) {
          await deleteImage(oldItem.imageUrl);
        }
      }

      const updatedItem = await inventoryService.update(id, body);
      if (!updatedItem) {
        return NextResponse.json({ error: "Item not found" }, { status: 404 });
      }
      return NextResponse.json(updatedItem);
    } catch (error) {
      console.error("Controller Error (update):", error);
      return NextResponse.json({ error: "Failed to update inventory item" }, { status: 500 });
    }
  }

  async delete(id: number) {
    try {
      // Get item first to get its image URL
      const item = await inventoryService.getById(id);
      
      if (item?.imageUrl) {
        await deleteImage(item.imageUrl);
      }

      const deletedItem = await inventoryService.delete(id);
      if (!deletedItem) {
        return NextResponse.json({ error: "Item not found" }, { status: 404 });
      }
      return NextResponse.json(deletedItem);
    } catch (error) {
      console.error("Controller Error (delete):", error);
      return NextResponse.json({ error: "Failed to delete inventory item" }, { status: 500 });
    }
  }
}

export const inventoryController = new InventoryController();
