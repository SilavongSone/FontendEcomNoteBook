import { create } from "zustand";
import { Order } from "@/types/order";
import * as orderApi from "@/lib/api/orders/route";

interface OrderState {
  orders: Order[];
  fetchOrders: () => Promise<void>;
  addOrder: (order: Partial<Order>) => Promise<void>;
  updateOrder: (id: number, order: Partial<Order>) => Promise<void>;
  deleteOrder: (id: number) => Promise<void>;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],

  fetchOrders: async () => {
    try {
      const orders = await orderApi.getOrders();
      set({ orders });
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  },

  addOrder: async (order) => {
    try {
      const newOrder = await orderApi.createOrder(order);
      set({ orders: [...get().orders, newOrder] });
    } catch (error) {
      console.error("Failed to add order:", error);
    }
  },

  updateOrder: async (id, order) => {
    try {
      const updated = await orderApi.updateOrder(id, order);
      set({
        orders: get().orders.map(o => o.id === id ? updated : o),
      });
    } catch (error) {
      console.error("Failed to update order:", error);
    }
  },

  deleteOrder: async (id) => {
    try {
      await orderApi.deleteOrder(id);
      set({
        orders: get().orders.filter(o => o.id !== id),
      });
    } catch (error) {
      console.error("Failed to delete order:", error);
    }
  },
}));
