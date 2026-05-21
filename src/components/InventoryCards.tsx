"use client";

import { Pencil, Trash2, Package } from "lucide-react";
import { InventoryItem } from "@/types/inventory";

interface InventoryCardsProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: number) => void;
}

export default function InventoryCards({ items, onEdit, onDelete }: InventoryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:border-gray-300 transition-all duration-200"
        >
          <div className="aspect-video relative bg-gray-100 flex items-center justify-center overflow-hidden">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <Package className="w-12 h-12 text-gray-300" />
            )}
            <div className="absolute top-2 right-2 flex gap-1">
              <button
                onClick={() => onEdit(item)}
                className="p-2 bg-white/90 hover:bg-white text-gray-700 rounded-full shadow-sm transition-colors"
                title="Edit"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(item.id)}
                className="p-2 bg-white/90 hover:bg-white text-red-600 rounded-full shadow-sm transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-lg font-bold text-gray-900 truncate">{item.name}</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Qty: {item.quantity}
              </span>
            </div>
            <p className="text-gray-500 text-sm line-clamp-2 mb-4 min-h-[2.5rem]">
              {item.description || "No description provided."}
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
              <span className="text-xl font-bold text-gray-900">
                ${(item.price / 100).toFixed(2)}
              </span>
              <span className="text-xs text-gray-400">
                Added {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
