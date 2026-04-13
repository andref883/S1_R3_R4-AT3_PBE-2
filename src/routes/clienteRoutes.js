import { Router } from "express";
import ClienteController from "../controllers/clienteController.js";

const router = Router();
const controller = new ClienteController();

//  CLIENTE
router.get("/", (req, res) => controller.listar(req, res));
router.get("/:id/completo", (req, res) => controller.buscarCompleto(req, res));
router.post("/", (req, res) => controller.inserir(req, res));
router.delete("/:id", (req, res) => controller.deletar(req, res));

//  ENDEREÇO DENTRO DO CLIENTE
router.post("/:id/endereco", (req, res) => controller.adicionarEndereco(req, res));

//  TELEFONE DENTRO DO CLIENTE
router.post("/:id/telefone", (req, res) => controller.adicionarTelefone(req, res));
router.put("/:id", (req, res) => controller.atualizar(req, res));

export default router;