"use client";

import React, { useEffect, useState } from "react";
import { useOrderStore } from "@/lib/store/orderStore";
import type { Order } from "@/types/order";

interface OrderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

interface OrderFormData {
  userId: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  tax: number;
  shippingAddress: string;
  notes: string;
  orderItems: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
}

const initialFormState: OrderFormData = {
  userId: 0,
  status: "PENDING",
  paymentStatus: "UNPAID",
  paymentMethod: "",
  tax: 0,
  shippingAddress: "",
  notes: "",
  orderItems: [
    {
      productId: 0,
      quantity: 1,
      unitPrice: 0,
      discount: 0,
      total: 0,
    },
  ],
  subtotal: 0,
  discount: 0,
  total: 0,
};

const OrdersPage = () => {
  const { orders, fetchOrders, addOrder, updateOrder, deleteOrder } = useOrderStore();
  const [formData, setFormData] = useState<OrderFormData>(initialFormState);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const calculateTotals = () => {
    const subtotal = formData.orderItems.reduce((sum, item) => {
      const itemTotal = item.quantity * item.unitPrice - item.discount;
      return sum + itemTotal;
    }, 0);

    const totalDiscount = formData.orderItems.reduce((sum, item) => sum + item.discount, 0);
    const total = subtotal + formData.tax;

    setFormData((prev) => ({
      ...prev,
      subtotal,
      discount: totalDiscount,
      total,
      orderItems: prev.orderItems.map((item) => ({
        ...item,
        total: item.quantity * item.unitPrice - item.discount,
      })),
    }));
  };

  useEffect(() => {
    calculateTotals();
  }, [formData.orderItems.length, formData.tax]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "userId" || name === "tax" ? Number(value) : value,
    }));
  };

  const handleOrderItemChange = (index: number, field: string, value: string) => {
    const newOrderItems = [...formData.orderItems];
    newOrderItems[index] = {
      ...newOrderItems[index],
      [field]: Number(value) || 0,
    };
    setFormData((prev) => ({ ...prev, orderItems: newOrderItems }));
  };

  const addOrderItem = () => {
    setFormData((prev) => ({
      ...prev,
      orderItems: [
        ...prev.orderItems,
        {
          productId: 0,
          quantity: 1,
          unitPrice: 0,
          discount: 0,
          total: 0,
        },
      ],
    }));
  };

  const removeOrderItem = (index: number) => {
    if (formData.orderItems.length > 1) {
      setFormData((prev) => ({
        ...prev,
        orderItems: prev.orderItems.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async () => {
    if (!formData.userId) {
      alert("Please enter a User ID");
      return;
    }

    const hasInvalidItems = formData.orderItems.some(
      item => !item.productId || item.quantity < 1 || item.unitPrice < 0
    );
    
    if (hasInvalidItems) {
      alert("Please fill in all order items correctly");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderData = {
        userId: formData.userId,
        status: formData.status,
        paymentStatus: formData.paymentStatus,
        paymentMethod: formData.paymentMethod || undefined,
        tax: formData.tax,
        shippingAddress: formData.shippingAddress || undefined,
        notes: formData.notes || undefined,
        orderItems: formData.orderItems,
        subtotal: formData.subtotal,
        discount: formData.discount,
        total: formData.total,
      };

      if (editingOrder) {
        await updateOrder(editingOrder.id, orderData as Partial<Order>);
        alert("Order updated successfully!");
      } else {
        await addOrder(orderData as Partial<Order>);
        alert("Order created successfully!");
      }

      resetForm();
      setShowForm(false);
    } catch (err) {
      setError("Failed to save order. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (order: Order) => {
    setEditingOrder(order);
    setFormData({
      userId: order.userId,
      status: order.status,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod || "",
      tax: order.tax || 0,
      shippingAddress: order.shippingAddress || "",
      notes: order.notes || "",
      orderItems: order.orderItems || [
        {
          productId: 0,
          quantity: 1,
          unitPrice: 0,
          discount: 0,
          total: 0,
        },
      ],
      subtotal: order.subtotal || 0,
      discount: order.discount || 0,
      total: order.total,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await deleteOrder(id);
        alert("Order deleted successfully!");
      } catch (err) {
        alert("Failed to delete order. Please try again.");
        console.error(err);
      }
    }
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingOrder(null);
    setError("");
  };

  const handleCancelEdit = () => {
    resetForm();
    setShowForm(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("lo-LA", {
      style: "currency",
      currency: "LAK",
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-800",
      CONFIRMED: "bg-blue-100 text-blue-800",
      PROCESSING: "bg-indigo-100 text-indigo-800",
      SHIPPED: "bg-purple-100 text-purple-800",
      DELIVERED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
      REFUNDED: "bg-orange-100 text-orange-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPaymentStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      UNPAID: "bg-red-100 text-red-800",
      PAID: "bg-green-100 text-green-800",
      PARTIALLY_PAID: "bg-orange-100 text-orange-800",
      REFUNDED: "bg-gray-100 text-gray-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Orders Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
        >
          {showForm ? "Close Form" : "Create New Order"}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {showForm && (
        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            {editingOrder ? "Edit Order" : "Create New Order"}
          </h2>
          
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User ID *
                </label>
                <input
                  type="number"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status *
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="PENDING">Pending</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="PROCESSING">Processing</option>
                  <option value="SHIPPED">Shipped</option>
                  <option value="DELIVERED">Delivered</option>
                  <option value="CANCELLED">Cancelled</option>
                  <option value="REFUNDED">Refunded</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Status *
                </label>
                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="UNPAID">Unpaid</option>
                  <option value="PAID">Paid</option>
                  <option value="PARTIALLY_PAID">Partially Paid</option>
                  <option value="REFUNDED">Refunded</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod || ""}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select method</option>
                  <option value="CASH">Cash</option>
                  <option value="CREDIT_CARD">Credit Card</option>
                  <option value="DEBIT_CARD">Debit Card</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="BCEL_ONE">BCEL One</option>
                  <option value="M_MONEY">M-Money</option>
                  <option value="PAYPAL">PayPal</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax (LAK)
                </label>
                <input
                  type="number"
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Shipping Address
              </label>
              <textarea
                name="shippingAddress"
                value={formData.shippingAddress}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter shipping address..."
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Additional notes..."
              />
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-gray-800">Order Items</h3>
                <button
                  type="button"
                  onClick={addOrderItem}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-4">
                {formData.orderItems.map((item, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Product ID *
                        </label>
                        <input
                          type="number"
                          value={item.productId}
                          onChange={(e) =>
                            handleOrderItemChange(index, "productId", e.target.value)
                          }
                          min="1"
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Quantity *
                        </label>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            handleOrderItemChange(index, "quantity", e.target.value)
                          }
                          min="1"
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Unit Price (LAK) *
                        </label>
                        <input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) =>
                            handleOrderItemChange(index, "unitPrice", e.target.value)
                          }
                          min="0"
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Discount (LAK)
                        </label>
                        <input
                          type="number"
                          value={item.discount}
                          onChange={(e) =>
                            handleOrderItemChange(index, "discount", e.target.value)
                          }
                          min="0"
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="flex items-end">
                        <div className="flex-1">
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Total (LAK)
                          </label>
                          <input
                            type="text"
                            value={formatCurrency(item.total)}
                            readOnly
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm bg-gray-100"
                          />
                        </div>
                        {formData.orderItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeOrderItem(index)}
                            className="ml-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-md border border-blue-200 mb-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Subtotal:</span>
                  <p className="font-semibold text-lg">{formatCurrency(formData.subtotal)}</p>
                </div>
                <div>
                  <span className="text-gray-600">Tax:</span>
                  <p className="font-semibold text-lg">{formatCurrency(formData.tax)}</p>
                </div>
                <div>
                  <span className="text-gray-600">Discount:</span>
                  <p className="font-semibold text-lg text-red-600">
                    -{formatCurrency(formData.discount)}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Total:</span>
                  <p className="font-bold text-xl text-blue-600">{formatCurrency(formData.total)}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : editingOrder ? "Update Order" : "Create Order"}
              </button>
              <button
                onClick={handleCancelEdit}
                className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>
        </div>

        {orders.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No orders found. Create your first order!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Order #
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    User ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Method
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {order.userId}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPaymentStatusBadge(order.paymentStatus)}`}>
                        {order.paymentStatus.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {order.paymentMethod ? order.paymentMethod.replace('_', ' ') : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-center">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(order)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(order.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;