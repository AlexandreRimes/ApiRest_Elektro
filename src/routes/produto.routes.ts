import { Router } from "express";
import ProdutoController from "../controllers/produto.controller";

const router = Router();

router.get("/", ProdutoController.products);
router.get("/:id", ProdutoController.getOneProduct);
router.post("/", ProdutoController.createProduct);
router.put("/:id", ProdutoController.updateProduct);
router.delete("/:id", ProdutoController.deleteProduct);
router.post('/:id_produto/categoria/:id_categoria', ProdutoController.relacionarCategoria);
router.delete('/:id_produto/categoria', ProdutoController.removerCategoria);

export default router;
