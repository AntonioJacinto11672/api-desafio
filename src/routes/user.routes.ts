import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", (req, res, next) => userController.listar(req, res, next));
router.get("/:id", (req, res, next) => userController.buscarPorId(req, res, next));
router.post("/", (req, res, next) => userController.criar(req, res, next));
router.patch("/:id", (req, res, next) => userController.atualizar(req, res, next));
router.delete("/:id", (req, res, next) => userController.remover(req, res, next));

export const userRoutes = router;
