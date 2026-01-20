import { Router } from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller";
import { authGuard, adminOnly } from "../middlewares/auth.middleware";

const router: Router = Router();

router.get("/", getProducts);
router.post("/", authGuard, createProduct);
router.put("/:id", authGuard, updateProduct);
router.delete("/:id", authGuard, adminOnly, deleteProduct);

export default router;
 
