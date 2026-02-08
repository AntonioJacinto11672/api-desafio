import { Router } from "express";
import { authController } from "../controllers/auth.controller";

const router = Router();

router.post("/registrar", (req, res, next) => authController.registrar(req, res, next));
router.post("/login", (req, res, next) => authController.login(req, res, next));

export const authRoutes = router;
