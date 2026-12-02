import express from "express";

import {
    obterProgresso,
    obterDashboard
} from "../LogicasFuncionalidades/dashboardController.js";

const router = express.Router();

router.get("/", obterDashboard);
router.get("/progresso", obterProgresso);

export default router;