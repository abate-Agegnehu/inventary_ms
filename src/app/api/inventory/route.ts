import { inventoryController } from "@/controllers/inventory.controller";

export async function GET() {
  return await inventoryController.getAll();
}

export async function POST(req: Request) {
  return await inventoryController.create(req);
}
