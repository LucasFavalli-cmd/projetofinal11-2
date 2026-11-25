
import express from "express";
import cors from "cors";

// Criando a aplicação Express
const app = express();

// Configurações do servidor
app.use(cors());
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
    res.status(200).send("API do TaskFlow funcionando!");
});

// Porta do servidor
const PORT = 3000;

// Inicializando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
