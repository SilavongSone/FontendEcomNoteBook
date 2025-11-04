"use client";
import { useState, useEffect } from "react";
import { useCategoryStore } from "@/lib/store/categoryStore";
import { useCategoryForm } from "@/hooks/useCategoryForm";
import CategoryList from "@/components/admin/categorys/CategoryList";
import CategoryFormView from "@/components/admin/categorys/CategoryFormView";

export default function CategoryPage() {
  const { categories, loading, fetchCategories } = useCategoryStore();
  const [view, setView] = useState<"list" | "form">("list");

  const {
    formData,
    editingCategory,
    actionLoading,
    handleChange,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleEdit,
    resetForm,
  } = useCategoryForm();

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleAddNew = () => {
    resetForm();
    setView("form");
  };

  const handleEditClick = (category: any) => {
    handleEdit(category);
    setView("form");
  };

  const handleCancel = () => {
    resetForm();
    setView("list");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const success = editingCategory
      ? await handleUpdate(e)
      : await handleCreate(e);
    if (success) {
      setView("list");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {view === "list" ? (
          <CategoryList
            categories={categories}
            loading={loading}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onAddNew={handleAddNew}
          />
        ) : (
          <CategoryFormView
            formData={formData}
            isEditing={!!editingCategory}
            loading={actionLoading}
            onSubmit={handleSubmit}
            onChange={handleChange}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}