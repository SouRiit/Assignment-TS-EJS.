import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  category?: string;
  inStock: boolean;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String },
  inStock: { type: Boolean, required: true }
});

export const Product = model<IProduct>("Product", productSchema);
