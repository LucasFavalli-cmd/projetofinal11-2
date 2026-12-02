
import express from "express";
import cors from "cors";

import tarefasRoutes from "./Rotas/tarefasRoutes.js";
import categoriasRoutes from "./Rotas/categoriasRoute.js";

import { errorMiddleware } from "./Requisicoes&Erros/errorMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
    res.status(200).send("API do TaskFlow funcionando!");
});

// Rotas de tarefas
app.use("/api/tarefas", tarefasRoutes);

// Rotas de categorias
app.use("/api/categorias", categoriasRoutes);

// Tratamento de erros
app.use(errorMiddleware);


app.use("/api/conquistas", conquistasRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


import conquistasRoutes from "./Rotas/conquistasRoutes.js";
import dashboardRoutes from "./Rotas/dashboardRoutes.js";