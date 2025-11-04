"use client";
import { useState, FormEvent } from "react";
import { useCategoryStore } from "@/lib/store/categoryStore";
import { Category, CategoryFormData } from "@/types/category";

const initialFormData: CategoryFormData = {
  name: "",
  description: "",
};

export function useCategoryForm() {
  const { addCategory, updateCategory, removeCategory, fetchCategories } = useCategoryStore();
  const [formData, setFormData] = useState<CategoryFormData>(initialFormData);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingCategory(null);
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      return alert("Name is required");
    }

    setActionLoading(true);
    try {
      await addCategory(formData);
      alert("Category created successfully!");
      resetForm();
      await fetchCategories();
      return true;
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Error creating category");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return false;
    if (!formData.name) {
      return alert("Name is required");
    }

    setActionLoading(true);
    try {
      await updateCategory(Number(editingCategory.id), formData);
      alert("Category updated successfully!");
      resetForm();
      await fetchCategories();
      return true;
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Error updating category");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure to delete "${name}"?`)) return;

    setActionLoading(true);
    try {
      await removeCategory(id);
      alert("Category deleted successfully!");
      await fetchCategories();
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Error deleting category");
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || "",
    });
  };

  return {
    formData,
    editingCategory,
    actionLoading,
    handleChange,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleEdit,
    resetForm,
  };
}
