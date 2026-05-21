"use client";

import { Package, Plus, List, LayoutGrid } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InventoryHeaderProps {
  viewMode: "table" | "card";
  setViewMode: (mode: "table" | "card") => void;
  onAddClick: () => void;
}

export default function InventoryHeader({
  viewMode,
  setViewMode,
  onAddClick,
}: InventoryHeaderProps) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Package className="w-8 h-8 text-blue-600" />
          Inventory Management
        </h1>
        <p className="text-gray-500 mt-1">Manage your stock efficiently</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center bg-gray-100 p-1 rounded-lg mr-2">
          <button
            onClick={() => setViewMode("table")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
              viewMode === "table"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <List className="w-4 h-4" />
            Table
          </button>
          <button
            onClick={() => setViewMode("card")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
              viewMode === "card"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <LayoutGrid className="w-4 h-4" />
            Cards
          </button>
        </div>
        <button
          onClick={onAddClick}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Add New Item
        </button>
      </div>
    </header>
  );
}
