"use client";

import { useEffect } from "react";
import { useProductStore } from "@/lib/store/productStore";
import { useCategoryStore } from "@/lib/store/categoryStore";

import SearchFillter from "@/components/SearchFillter";
import Products from "@/components/Products";
import Headers from "@/components/Header";
import { Category } from "@/types/category";

// Define type for categories if you have a shape


export default function Shop() {
  const { products, loading, fetchProducts } = useProductStore();
  const { categories, fetchCategories } = useCategoryStore();

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-muted-foreground">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Headers />

      {/* Search & Filter */}
      {/* Add type assertion if needed, or properly type the component props */}
      <SearchFillter categories={categories as Category[]} />

      {/* Products Grid */}
      <Products products={products} />
    </div>
  );
}
