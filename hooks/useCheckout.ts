// src/lib/hooks/useCheckout.ts
import { useState } from "react";
import { useCartStore, CartItem } from "@/lib/store/cartStore";
import { checkoutOrder, CheckoutData, OrderResponse } from "@/lib/api/chechout/route";

export const useCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderResponse | null>(null);

  const clearCart = useCartStore((state) => state.clearCart);
  const cartItems = useCartStore((state) => state.items);

  const doCheckout = async (shippingAddress: string, paymentMethod: string, notes?: string) => {
    if (cartItems.length === 0) {
      setError("Cart is empty");
      return null;
    }

    setLoading(true);
    setError(null);

    const data: CheckoutData = {
      cartItems,
      shippingAddress,
      paymentMethod,
      notes,
    };

    try {
      const result = await checkoutOrder(data);
      setOrder(result);
      clearCart();
      setLoading(false);
      return result;
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || "Checkout failed");
      setLoading(false);
      return null;
    }
  };

  return { doCheckout, loading, error, order };
};
