import { Router } from "express";
import { getAllUsers, getUserById } from "../controllers/userController";
import { authenticateJWT, adminOnly } from "../middleware/auth";

const router = Router();

router.get("/", authenticateJWT as any, adminOnly as any, getAllUsers as any);
router.get("/:id", authenticateJWT as any, adminOnly as any, getUserById as any);

export default router;
