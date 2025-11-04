import { Product } from "./product";
export type OrderStatus = 
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

export type PaymentMethod = 
  | "CASH"
  | "CREDIT_CARD"
  | "DEBIT_CARD"
  | "BANK_TRANSFER"
  | "BCEL_ONE"
  | "M_MONEY"
  | "PAYPAL"
  | "OTHER";

export type PaymentStatus =
  | "UNPAID"
  | "PARTIALLY_PAID"
  | "PAID"
  | "REFUNDED";

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
  product?: Product; // optional if you want to include product details
}

export interface Order {
  id: number;
  orderNumber: string;
  userId: number;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod?: PaymentMethod;
  confirmedById?: number;
  confirmedAt?: string;
  shippedById?: number;
  shippedAt?: string;
  paymentStatus: PaymentStatus;
  shippingAddress?: string;
  notes?: string;
  orderDate: string;
  deliveredDate?: string;
  createdAt: string;
  updatedAt: string;
  orderItems?: OrderItem[];
}
