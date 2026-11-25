
import { lerArquivo } from "./FuncoesAuxiliares/arquivoUtils.js";

import {
    tarefasFile,
    categoriasFile,
    conquistasFile
} from "./config/database.js";

// Testando a leitura dos arquivos JSON
async function testarLeitura() {

    const tarefas = await lerArquivo(tarefasFile);
    const categorias = await lerArquivo(categoriasFile);
    const conquistas = await lerArquivo(conquistasFile);

    console.log("Tarefas:", tarefas);
    console.log("Categorias:", categorias);
    console.log("Conquistas:", conquistas);

}

testarLeitura();
