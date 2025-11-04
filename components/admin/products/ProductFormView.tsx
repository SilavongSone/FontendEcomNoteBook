"use client";
import { FormEvent } from "react";
import { ProductFormData } from "@/types/product";

interface Category {
  id: number;
  name: string;
}

interface ProductFormViewProps {
  formData: ProductFormData;
  categories: Category[];
  preview: string | null;
  isEditing: boolean;
  loading: boolean;
  onSubmit: (e: FormEvent) => void;
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCancel: () => void;
}

export default function ProductFormView({
  formData,
  categories,
  preview,
  isEditing,
  loading,
  onSubmit,
  onChange,
  onImageChange,
  onCancel,
}: ProductFormViewProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {isEditing ? "✏️ Edit Product" : "📝 Add New Product"}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Back to List
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">SKU *</label>
              <input
                type="text"
                name="sku"
                placeholder="SKU"
                value={formData.sku}
                onChange={onChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={onChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={onChange}
              className="w-full p-2 border rounded"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Category *
              </label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={onChange}
                className="w-full p-2 border rounded"
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Brand</label>
              <input
                type="text"
                name="brand"
                placeholder="Brand"
                value={formData.brand}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Size</label>
              <select
                name="size"
                value={formData.size}
                onChange={onChange}
                className="w-full p-2 border rounded"
              >
                <option value="">Select Size</option>
                <option value="A4">A4</option>
                <option value="A5">A5</option>
                <option value="Letter">Letter</option>
                <option value="Legal">Legal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Pages</label>
              <input
                type="number"
                name="pages"
                placeholder="Number of pages"
                value={formData.pages}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <input
                type="text"
                name="color"
                placeholder="Color"
                value={formData.color}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Binding</label>
              <select
                name="binding"
                value={formData.binding}
                onChange={onChange}
                className="w-full p-2 border rounded"
              >
                <option value="">Select Binding</option>
                <option value="Spiral">Spiral</option>
                <option value="Hardcover">Hardcover</option>
                <option value="Softcover">Softcover</option>
                <option value="Saddle Stitch">Saddle Stitch</option>
                <option value="Casebound">Casebound</option>
                <option value="Comb">Comb</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Paper Type
              </label>
              <select
                name="paperType"
                value={formData.paperType}
                onChange={onChange}
                className="w-full p-2 border rounded"
              >
                <option value="">Select Paper Type</option>
                <option value="Ruled">Ruled</option>
                <option value="Plain">Plain</option>
                <option value="Grid">Grid</option>
                <option value="Dotted">Dotted</option>
                <option value="Lined">Lined</option>
                <option value="Music">Music</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Price *</label>
              <input
                type="number"
                step="0.01"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={onChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Cost</label>
              <input
                type="number"
                step="0.01"
                name="cost"
                placeholder="Cost"
                value={formData.cost}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Stock</label>
              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={formData.stock}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Minimum Stock
              </label>
              <input
                type="number"
                name="minStock"
                placeholder="Min Stock"
                value={formData.minStock}
                onChange={onChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                name="isActive"
                value={formData.isActive}
                onChange={onChange}
                className="w-full p-2 border rounded"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={onImageChange}
              className="w-full"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-32 h-32 object-cover mt-2 rounded"
              />
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}