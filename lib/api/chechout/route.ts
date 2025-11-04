import axios from "axios";
import { CartItem } from "@/lib/store/cartStore";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// สร้าง axios instance ที่ใส่ token อัตโนมัติ
const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface CheckoutData {
  cartItems: CartItem[];
  shippingAddress: string;
  paymentMethod: string; // เช่น CASH, CREDIT_CARD, BCEL_ONE
  notes?: string;
}

export interface OrderItemResponse {
  id: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
  product: {
    id: number;
    name: string;
    price: number;
    image?: string;
  };
}

export interface OrderResponse {
  id: number;
  orderNumber: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  shippingAddress?: string;
  notes?: string;
  status: string;
  paymentStatus: string;
  orderItems: OrderItemResponse[];
  createdAt: string;
  updatedAt: string;
}

// POST Checkout
export const checkoutOrder = async (data: CheckoutData): Promise<OrderResponse> => {
  try {
    const res = await api.post<OrderResponse>("/orders/checkout", data);
    return res.data;
  } catch (error: any) {
    console.error("Error during checkout:", error.response?.data || error.message);
    throw error;
  }
};
