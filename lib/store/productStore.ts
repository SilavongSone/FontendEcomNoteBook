import { create } from "zustand";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/products/route";
import { Product } from "@/types/product";


interface ProductStore {
  products: Product[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
  addProduct: (productData: Partial<Product>) => Promise<void>;
  updateProduct: (id: number, productData: Partial<Product>) => Promise<void>;
  removeProduct: (id: number) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const data = await getProducts();
      set({ products: data });
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      set({ loading: false });
    }
  },

  addProduct: async (productData) => {
    set({ loading: true });
    try {
      const newProduct = await createProduct(productData);
      set({ products: [...get().products, newProduct] });
    } catch (err) {
      console.error("Failed to create product:", err);
    } finally {
      set({ loading: false });
    }
  },

  updateProduct: async (id, productData) => {
    set({ loading: true });
    try {
      const updatedProduct = await updateProduct(id, productData);
      set({
        products: get().products.map((p) => (p.id === id ? updatedProduct : p)),
      });
    } catch (err) {
      console.error("Failed to update product:", err);
    } finally {
      set({ loading: false });
    }
  },

  removeProduct: async (id) => {
    set({ loading: true });
    try {
      await deleteProduct(id);
      set({ products: get().products.filter((p) => p.id !== id) });
    } catch (err) {
      console.error("Failed to delete product:", err);
    } finally {
      set({ loading: false });
    }
  },
}));
export type { Product };

