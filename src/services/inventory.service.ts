import { db } from "@/db";
import { inventory, type NewInventory } from "@/db/schema";
import { eq } from "drizzle-orm";

export class InventoryService {
  async getAll() {
    return await db.select().from(inventory).orderBy(inventory.createdAt);
  }

  async getById(id: number) {
    const result = await db.select().from(inventory).where(eq(inventory.id, id));
    return result[0];
  }

  async create(data: NewInventory) {
    const result = await db.insert(inventory).values(data).returning();
    return result[0];
  }

  async update(id: number, data: Partial<NewInventory>) {
    const result = await db
      .update(inventory)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(inventory.id, id))
      .returning();
    return result[0];
  }

  async delete(id: number) {
    const result = await db
      .delete(inventory)
      .where(eq(inventory.id, id))
      .returning();
    return result[0];
  }
}

export const inventoryService = new InventoryService();
