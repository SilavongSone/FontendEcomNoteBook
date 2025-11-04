import { Order } from "@/types/order";
import axios from "axios";

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/orders`;

// สร้าง axios instance ที่ใส่ token อัตโนมัติ
const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
   config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// GET all orders
export const getOrders = async (): Promise<Order[]> => {
  try {
    const { data } = await api.get<Order[]>("/");
    return data;
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    throw error;
  }
};

// GET single order by ID
export const getOrderById = async (id: number): Promise<Order> => {
  try {
    const { data } = await api.get<Order>(`/${id}`);
    return data;
  } catch (error) {
    console.error(`Failed to fetch order ${id}:`, error);
    throw error;
  }
};

// CREATE order
export const createOrder = async (order: Partial<Order>): Promise<Order> => {
  try {
    const { data } = await api.post<Order>("/", order);
    return data;
  } catch (error: any) {
    console.error("Failed to create order:", error.response?.data || error.message);
    throw error;
  }
};

// UPDATE order
export const updateOrder = async (id: number, order: Partial<Order>): Promise<Order> => {
  try {
    const { data } = await api.put<Order>(`/${id}`, order);
    return data;
  } catch (error: any) {
    console.error(`Failed to update order ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

// DELETE order
export const deleteOrder = async (id: number): Promise<void> => {
  try {
    await api.delete(`/${id}`);
  } catch (error: any) {
    console.error(`Failed to delete order ${id}:`, error.response?.data || error.message);
    throw error;
  }
};
