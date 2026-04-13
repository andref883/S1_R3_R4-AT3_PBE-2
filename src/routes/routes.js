import express from "express";
import clienteRoutes from "./clienteRoutes.js";
import categoriaRoutes from "./categoriaRoutes.js";

const router = express.Router();

router.use("/cliente", clienteRoutes);
router.use("/categoria", categoriaRoutes);

export default router;