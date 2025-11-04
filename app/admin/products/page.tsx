"use client";
import { useState, useEffect } from "react";
import { useProductStore } from "@/lib/store/productStore";
import { useProductForm } from "@/hooks/useProductForm";
import ProductList from "@/components/admin/products/ProductList";
import ProductFormView from "@/components/admin/products/ProductFormView";

interface Category {
  id: number;
  name: string;
}

export default function ProductPage() {
  const { products, loading, fetchProducts } = useProductStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [view, setView] = useState<"list" | "form">("list");

  const {
    formData,
    preview,
    editingProduct,
    actionLoading,
    handleChange,
    handleImageChange,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleEdit,
    resetForm,
  } = useProductForm();

  // Fetch products and categories on mount
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts]);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
      const response = await fetch(`${API_BASE}/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleAddNew = () => {
    resetForm();
    setView("form");
  };

  const handleEditClick = (product: any) => {
    handleEdit(product);
    setView("form");
  };

  const handleCancel = () => {
    resetForm();
    setView("list");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const success = editingProduct
      ? await handleUpdate(e)
      : await handleCreate(e);
    if (success) {
      setView("list");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {view === "list" ? (
          <ProductList
            products={products}
            loading={loading}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onAddNew={handleAddNew}
          />
        ) : (
          <ProductFormView
            formData={formData}
            categories={categories}
            preview={preview}
            isEditing={!!editingProduct}
            loading={actionLoading}
            onSubmit={handleSubmit}
            onChange={handleChange}
            onImageChange={handleImageChange}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}