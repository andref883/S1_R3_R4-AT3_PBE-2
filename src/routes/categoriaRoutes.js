import { Router } from "express";
import categoriaController from "../controllers/categoriaController.js";

const router = Router();

router.post("/", categoriaController.criar);
router.put("/:id", categoriaController.atualizar);
router.delete("/:id", categoriaController.deletar);
router.get("/", categoriaController.selecionar);

export default router;