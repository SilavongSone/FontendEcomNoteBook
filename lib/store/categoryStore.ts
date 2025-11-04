import { create } from "zustand";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../api/categorys/route";
import { Category } from "@/types/category";

interface CategoryStore {
  categories: Category[];
  loading: boolean;
  fetchCategories: () => Promise<void>;
  addCategory: (categoryData: Partial<Category>) => Promise<void>;
  updateCategory: (id: number, categoryData: Partial<Category>) => Promise<void>;
  removeCategory: (id: number) => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const data = await getCategories();
      set({ categories: data });
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    } finally {
      set({ loading: false });
    }
  },

  addCategory: async (categoryData) => {
    set({ loading: true });
    try {
      const newCategory = await createCategory(categoryData);
      set({ categories: [...get().categories, newCategory] });
    } catch (err) {
      console.error("Failed to create category:", err);
    } finally {
      set({ loading: false });
    }
  },

  updateCategory: async (id, categoryData) => {
    set({ loading: true });
    try {
      const updatedCategory = await updateCategory(id, categoryData);
      set({
        categories: get().categories.map((c) =>
          String(c.id) === String(id) ? updatedCategory : c
        ),
      });
    } catch (err) {
      console.error("Failed to update category:", err);
    } finally {
      set({ loading: false });
    }
  },

  removeCategory: async (id) => {
    set({ loading: true });
    try {
      await deleteCategory(id);
      set({ categories: get().categories.filter((c) => String(c.id) !== String(id)) });
    } catch (err) {
      console.error("Failed to delete category:", err);
    } finally {
      set({ loading: false });
    }
  },
}));
