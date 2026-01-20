import { Request, Response } from "express";
import { Product } from "../models/product";
import { productSchema } from "../validators/product.validator";

export const getProducts = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const products = await Product.find();
  res.json(products);
};

export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  const parsed = productSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json(parsed.error.issues);
    return;
  }

  const product = await Product.create(parsed.data);
  res.status(201).json(product);
};

export const updateProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!product) {
    res.sendStatus(404);
    return;
  }

  res.json(product);
};

export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.sendStatus(404);
    return;
  }
  res.sendStatus(204);
};