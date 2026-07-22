import { Router } from "express";
import { register, login, getProfile } from "../controllers/authController";
import { authenticateJWT, AuthenticatedRequest } from "../middleware/auth";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticateJWT as any, getProfile as any);

export default router;
