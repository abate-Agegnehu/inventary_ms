"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

// Components
import InventoryHeader from "@/components/InventoryHeader";
import InventoryTable from "@/components/InventoryTable";
import InventoryCards from "@/components/InventoryCards";
import InventoryModal from "@/components/InventoryModal";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

// Types
import { InventoryItem, InventoryFormData } from "@/types/inventory";

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  // Form state
  const [formData, setFormData] = useState<InventoryFormData>({
    name: "",
    description: "",
    quantity: 0,
    price: 0,
    imageUrl: "",
  });
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setError(null);
      const res = await fetch("/api/inventory");
      const data = await res.json();
      if (Array.isArray(data)) {
        setItems(data);
      } else {
        setError(data.error || "Failed to fetch inventory");
        setItems([]);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
      setError("An unexpected error occurred");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.src = reader.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);
          
          const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);
          setSelectedFile(compressedBase64);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let imageUrl = formData.imageUrl;

      if (selectedFile) {
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: selectedFile }),
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");
        imageUrl = uploadData.imageUrl;
      }

      const payload = {
        ...formData,
        imageUrl,
        quantity: Number(formData.quantity),
        price: Number(formData.price),
      };

      if (editingItem) {
        const res = await fetch(`/api/inventory/${editingItem.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Failed to update item");
        toast.success("Item updated successfully");
      } else {
        const res = await fetch("/api/inventory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Failed to create item");
        toast.success("Item created successfully");
      }

      setIsModalOpen(false);
      setEditingItem(null);
      setFormData({ name: "", description: "", quantity: 0, price: 0, imageUrl: "" });
      setSelectedFile(null);
      fetchItems();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error instanceof Error ? error.message : "Failed to save item");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="font-medium text-gray-900">Are you sure you want to delete this item?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                const res = await fetch(`/api/inventory/${id}`, { method: "DELETE" });
                if (!res.ok) throw new Error("Failed to delete item");
                toast.success("Item deleted successfully");
                fetchItems();
              } catch (error) {
                console.error("Error deleting item:", error);
                toast.error("Failed to delete item");
              }
            }}
            className="bg-red-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
      position: "top-center",
      style: {
        minWidth: "300px",
        padding: "16px",
      }
    });
  };

  const openEditModal = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description || "",
      quantity: item.quantity,
      price: item.price,
      imageUrl: item.imageUrl || "",
    });
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({ name: "", description: "", quantity: 0, price: 0, imageUrl: "" });
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <InventoryHeader 
          viewMode={viewMode} 
          setViewMode={setViewMode} 
          onAddClick={openAddModal} 
        />

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchItems} />
        ) : items.length === 0 ? (
          <EmptyState onAddClick={openAddModal} />
        ) : viewMode === "table" ? (
          <InventoryTable 
            items={items} 
            onEdit={openEditModal} 
            onDelete={handleDelete} 
          />
        ) : (
          <InventoryCards 
            items={items} 
            onEdit={openEditModal} 
            onDelete={handleDelete} 
          />
        )}
      </div>

      <InventoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        editingItem={editingItem}
        formData={formData}
        setFormData={setFormData}
        submitting={submitting}
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
        handleFileChange={handleFileChange}
      />
    </div>
  );
}
