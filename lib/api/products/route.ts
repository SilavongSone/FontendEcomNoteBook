import axios from "axios";
import { Product } from "@/lib/store/productStore";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// สร้าง axios instance ที่ใส่ token อัตโนมัติ
const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// GET all products
export const getProducts = async (): Promise<Product[]> => {
  try {
    const res = await api.get<Product[]>("/products");
    return res.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// GET single product by ID
export const getProductById = async (id: number): Promise<Product | null> => {
  try {
    const res = await api.get<Product>(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};

// CREATE new product
export const createProduct = async (productData: Partial<Product>): Promise<Product> => {
  try {
    const res = await api.post<Product>("/products", productData);
    return res.data;
  } catch (error: any) {
    console.error("Error creating product:", error.response?.data || error.message);
    throw error;
  }
};

// UPDATE product by ID
export const updateProduct = async (id: number, productData: Partial<Product>): Promise<Product> => {
  try {
    const res = await api.put<Product>(`/products/${id}`, productData);
    return res.data;
  } catch (error: any) {
    console.error("Error updating product:", error.response?.data || error.message);
    throw error;
  }
};

// DELETE product by ID
export const deleteProduct = async (id: number): Promise<void> => {
  try {
    await api.delete(`/products/${id}`);
  } catch (error: any) {
    console.error("Error deleting product:", error.response?.data || error.message);
    throw error;
  }
};
