import { Router } from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController";
import { authenticateJWT, adminOnly } from "../middleware/auth";

const router = Router();

router.post("/", authenticateJWT as any, createOrder as any);
router.get("/my", authenticateJWT as any, getMyOrders as any);
router.get("/", authenticateJWT as any, adminOnly as any, getAllOrders as any);
router.put("/:id/status", authenticateJWT as any, adminOnly as any, updateOrderStatus as any);

export default router;
