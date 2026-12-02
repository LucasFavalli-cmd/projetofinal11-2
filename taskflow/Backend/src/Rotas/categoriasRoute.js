
import express from "express";

import {
    listarCategorias,
    criarCategoria,
    atualizarCategoria,
    excluirCategoria
} from "../LogicasFuncionalidades/categoriasController.js";

const router = express.Router();

router.get("/", listarCategorias);
router.post("/", criarCategoria);
router.put("/:id", atualizarCategoria);
router.delete("/:id", excluirCategoria);

export default router;
