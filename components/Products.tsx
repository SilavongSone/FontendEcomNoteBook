"use client";

import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Package, FileText, Palette } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/lib/store/cartStore"; // <-- import cartStore

const Products = ({ products }: { products: Product[] }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">🛍️ Our Products</h2>
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="border-border shadow-sm hover:shadow-md transition-all group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                  <Image
                    src={product.imageUrl || "/placeholder.png"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {product.stock <= 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="destructive">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {product.category?.name || "General"}
                    </Badge>
                    {product.brand && (
                      <span className="text-xs text-muted-foreground">
                        {product.brand}
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="space-y-1 mb-3">
                    {product.size && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Package className="h-3 w-3 mr-1" />
                        <span>Size: {product.size}</span>
                        {product.pages && (
                          <span className="ml-2">• {product.pages} pages</span>
                        )}
                      </div>
                    )}
                    {product.paperType && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <FileText className="h-3 w-3 mr-1" />
                        <span>{product.paperType}</span>
                        {product.binding && (
                          <span className="ml-2">• {product.binding}</span>
                        )}
                      </div>
                    )}
                    {product.color && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Palette className="h-3 w-3 mr-1" />
                        <span>{product.color}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    SKU: {product.sku}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between pt-0">
                  <p className="text-2xl font-bold text-foreground">
                    {Number(product.price || 0).toLocaleString("lo-LA")} Kib
                  </p>
                  <Button
                    size="sm"
                    disabled={product.stock <= 0}
                    className="bg-blue-400 from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 disabled:opacity-50"
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price || 0,
                        quantity: 1,
                        imageUrl: product.imageUrl,
                      })
                    }
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {product.stock <= 0 ? "sale out" : "Add"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
