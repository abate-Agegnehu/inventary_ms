import { Package, Plus } from "lucide-react";

interface EmptyStateProps {
  onAddClick: () => void;
}

export default function EmptyState({ onAddClick }: EmptyStateProps) {
  return (
    <div className="bg-white rounded-xl border border-dashed border-gray-300 p-6 sm:p-12 text-center">
      <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
        <Package className="w-8 h-8 text-blue-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">No items found</h3>
      <p className="text-gray-500 mt-1 mb-6">Start by adding some items to your inventory</p>
      <button
        onClick={onAddClick}
        className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline"
      >
        <Plus className="w-4 h-4" />
        Add your first item
      </button>
    </div>
  );
}
