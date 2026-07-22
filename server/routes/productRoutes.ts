import { Router } from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";
import { authenticateJWT, adminOnly } from "../middleware/auth";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", authenticateJWT as any, adminOnly as any, createProduct as any);
router.put("/:id", authenticateJWT as any, adminOnly as any, updateProduct as any);
router.delete("/:id", authenticateJWT as any, adminOnly as any, deleteProduct as any);

export default router;
