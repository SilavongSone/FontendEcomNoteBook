export interface Product {
  id: number;
  sku: string;
  name: string;
  description?: string;
  categoryId: number;
  category?: {
    id: number;
    name: string;
  };
  brand?: string;
  size?: string;
  pages?: number;
  binding?: string;
  paperType?: string;
  color?: string;
  price: number;
  cost?: number;
  stock: number;
  minStock: number;
  isActive: boolean;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  sku: string;
  name: string;
  description: string;
  categoryId: string;
  brand: string;
  size: string;
  pages: string;
  binding: string;
  paperType: string;
  color: string;
  price: string;
  cost: string;
  stock: string;
  minStock: string;
  isActive: string;
}