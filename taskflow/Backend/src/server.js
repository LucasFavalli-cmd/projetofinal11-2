import express from "express";
import cors from "cors";

import tarefasRoutes from "./Rotas/tarefasRoutes.js";
import categoriasRoutes from "./Rotas/categoriasRoute.js";
import conquistasRoutes from "./Rotas/conquistasRoutes.js";
import dashboardRoutes from "./Rotas/dashboardRoutes.js";
import { errorMiddleware } from "./Requisicoes&Erros/errorMiddleware.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("API do TaskFlow funcionando!");
});

app.use("/api/tarefas", tarefasRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/conquistas", conquistasRoutes);
app.use("/api/dashboard", dashboardRoutes);

// O middleware de erro fica depois de todas as rotas.
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;
