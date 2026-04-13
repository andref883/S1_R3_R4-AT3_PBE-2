import { Router } from "express";
import produtoController from "../controllers/ProdutoController.js";
import uploadImage from "../middlewares/uploadImage.js";

const produtoRoutes = Router();

produtoRoutes.post("/", uploadImage, produtoController.criar);
produtoRoutes.put("/", uploadImage, produtoController.atualizar);
produtoRoutes.get("/", produtoController.selecionar);
produtoRoutes.delete("/:id", produtoController.deletar);

export default produtoRoutes;