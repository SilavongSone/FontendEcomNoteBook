"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";

export default function CheckoutDropdown() {
  const cartItems = useCartStore((state) => state.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
              {totalItems}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-96 max-h-[400px] overflow-y-auto p-2"
      >
        <div className="text-sm font-semibold px-2 py-1">🛒 Cart</div>
        <DropdownMenuSeparator />

        {cartItems.length > 0 ? (
          <>
            {cartItems.map((item) => (
              <DropdownMenuItem
                key={item.id}
                className="flex gap-3 items-center py-2 hover:bg-gray-50 rounded-md"
              >
                <div className="relative w-14 h-14 flex-shrink-0">
                  <Image
                    src={item.imageUrl || "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.quantity} × {item.price.toLocaleString("lo-LA")} ₭
                  </span>
                </div>
                <div className="font-medium">
                  {(item.price * item.quantity).toLocaleString("lo-LA")} ₭
                </div>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />
            <div className="px-4 py-2 font-bold flex justify-between">
              <span>Total:</span>
              <span>{totalPrice.toLocaleString("lo-LA")} ₭</span>
            </div>
            <DropdownMenuItem asChild>
              <Button
                asChild
                className="w-full text-center bg-blue-500 hover:bg-blue-600 text-white mt-1"
              >
                <a href="/checkout">Go to Checkout</a>
              </Button>
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem className="text-center text-muted-foreground py-4">
            Your cart is empty
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
