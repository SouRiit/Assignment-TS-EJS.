// import { z } from "zod";

// export const productSchema = z.object({
//   name: z.string().min(1),
//   price: z.number().positive(),
//   category: z.string().optional(),
//   inStock: z.boolean()
// });

// export type ProductInput = z.infer<typeof productSchema>;
import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.coerce.number().positive("Price must be positive"),
  category: z.string().min(1, "Category is required"),
  stock: z.coerce.number().int().nonnegative().optional(),
});

export type ProductInput = z.infer<typeof productSchema>;

