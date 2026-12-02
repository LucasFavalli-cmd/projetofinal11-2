import express from "express";
import {
    listarConquistas
} from "../LogicasFuncionalidades/conquistasController.js";

const router = express.Router();

router.get("/", listarConquistas);

export default router;