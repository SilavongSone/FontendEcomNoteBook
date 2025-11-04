"use client";
import { useState, FormEvent } from "react";
import { useProductStore } from "@/lib/store/productStore";
import { Product, ProductFormData } from "@/types/product";

const initialFormData: ProductFormData = {
  sku: "",
  name: "",
  description: "",
  categoryId: "1",
  brand: "",
  size: "",
  pages: "",
  binding: "",
  paperType: "",
  color: "",
  price: "",
  cost: "",
  stock: "0",
  minStock: "10",
  isActive: "true",
};

export function useProductForm() {
  const { addProduct, updateProduct, removeProduct, fetchProducts } = useProductStore();
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (preview) URL.revokeObjectURL(preview); // cleanup old preview
      setImage(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };


  const resetForm = () => {
    setFormData(initialFormData);
    setImage(null);
    setPreview(null);
    setEditingProduct(null);
  };

  const createFormData = () => {
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== "") data.append(key, value);
    });
    if (image) data.append("image", image);
    return data;
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sku || !formData.price) {
      return alert("Name, SKU, and Price are required");
    }

    setActionLoading(true);
    try {
      await addProduct(createFormData() as unknown as Partial<Product>);
      alert("Product created successfully!");
      resetForm();
      await fetchProducts();
      return true;
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Failed to create product");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return false;

    setActionLoading(true);
    try {
      await updateProduct(editingProduct.id, createFormData() as unknown as Partial<Product>);
      alert("Product updated successfully!");
      resetForm();
      await fetchProducts();
      return true;
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Failed to update product");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    setActionLoading(true);
    try {
      await removeProduct(id);
      alert("Product deleted successfully!");
      await fetchProducts();
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Failed to delete product");
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      sku: product.sku || "",
      name: product.name || "",
      description: product.description || "",
      categoryId: product.categoryId?.toString() || "1",
      brand: product.brand || "",
      size: product.size || "",
      pages: product.pages?.toString() || "",
      binding: product.binding || "",
      paperType: product.paperType || "",
      color: product.color || "",
      price: product.price?.toString() || "",
      cost: product.cost?.toString() || "",
      stock: product.stock?.toString() || "0",
      minStock: product.minStock?.toString() || "10",
      isActive: product.isActive ? "true" : "false",
    });
    setPreview(product.imageUrl || null);
  };

  return {
    formData,
    image,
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
  };
}
