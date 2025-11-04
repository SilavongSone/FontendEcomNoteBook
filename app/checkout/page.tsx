"use client";
import React, { useState } from "react";
import { useCartStore } from "@/lib/store/cartStore";
import { useCheckout } from "@/hooks/useCheckout";

export default function CheckoutPage() {
  const cartItems = useCartStore((state) => state.items);
  const { doCheckout, loading, error, order } = useCheckout();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      const result = await doCheckout(address, "CASH", `Customer: ${name}, Email: ${email}`);
      if (result) {
        alert(`Thank you ${name}! Your order (#${result.orderNumber}) has been placed.`);
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between mb-1">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
            <div className="flex justify-between font-bold mt-2">
              <span>Total:</span>
              <span>${totalPrice}</span>
            </div>
          </ul>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block mb-1">Address</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full border rounded-md p-2"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

        {error && <p className="text-red-500">{error}</p>}
        {order && <p className="text-green-600">Order #{order.orderNumber} placed successfully!</p>}
      </form>
    </div>
  );
}
