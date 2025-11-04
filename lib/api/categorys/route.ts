import axios from "axios";
import { Category } from "@/types/category";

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

// GET all categories
export const getCategories = async (): Promise<Category[]> => {
  try {
    const res = await api.get<Category[]>("/categories");
    return res.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

// CREATE new category
export const createCategory = async (categoryData: Partial<Category>): Promise<Category> => {
  try {
    const res = await api.post<Category>("/categories", categoryData);
    return res.data;
  } catch (error: any) {
    console.error("Error creating category:", error.response?.data || error.message);
    throw error;
  }
};

// UPDATE category by ID
export const updateCategory = async (id: number, categoryData: Partial<Category>): Promise<Category> => {
  try {
    const res = await api.put<Category>(`/categories/${id}`, categoryData);
    return res.data;
  } catch (error: any) {
    console.error("Error updating category:", error.response?.data || error.message);
    throw error;
  }
};

// DELETE category by ID
export const deleteCategory = async (id: number): Promise<void> => {
  try {
    await api.delete(`/categories/${id}`);
  } catch (error: any) {
    console.error("Error deleting category:", error.response?.data || error.message);
    throw error;
  }
};
