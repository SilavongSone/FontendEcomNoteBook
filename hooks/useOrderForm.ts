"use client";
import { useEffect } from "react";
import { useOrderStore } from "@/lib/store/orderStore";
import { Order } from "@/types/order";

export const useOrdersForm = () => {
  const { orders, fetchOrders, addOrder, updateOrder, deleteOrder } = useOrderStore();

  // Automatically fetch orders when the hook is used
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Hook helpers
  const createOrder = async (order: Partial<Order>) => {
    await addOrder(order);
  };

  const editOrder = async (id: number, order: Partial<Order>) => {
    if (!updateOrder) return;
    await updateOrder(id, order);
  };

  const removeOrder = async (id: number) => {
    if (!deleteOrder) return;
    await deleteOrder(id);
  };

  return {
    orders,
    fetchOrders,
    createOrder,
    editOrder,
    removeOrder,
  };
};
