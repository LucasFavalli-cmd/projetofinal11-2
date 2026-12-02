import { conquistasFile } from "../config/database.js";
import { lerArquivo } from "../FuncoesAuxiliares/arquivoUtils.js";

// Consultar todas as conquistas
export async function listarConquistas(req, res, next) {
    try {
        const conquistas = await lerArquivo(conquistasFile);

        res.status(200).json(conquistas);
    } catch (erro) {
        next(erro);
    }
}