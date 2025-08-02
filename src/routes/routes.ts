import { Router } from "express";
import usuarioRoutes from "./usuario.routes";
import produtoRoutes from "./produto.routes";

const router = Router();

router.use("/usuarios", usuarioRoutes);
router.use("/produtos", produtoRoutes);

export default router;

