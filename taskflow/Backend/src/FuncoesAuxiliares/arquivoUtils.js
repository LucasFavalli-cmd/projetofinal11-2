import fs from "fs/promises";

// Função para ler os dados de um arquivo JSON
export async function lerArquivo(caminho) {
    const conteudo = await fs.readFile(caminho, "utf-8");

    return JSON.parse(conteudo);
}

// Função para salvar os dados em um arquivo JSON
export async function salvarArquivo(caminho, dados) {
    const conteudo = JSON.stringify(dados, null, 4);

    await fs.writeFile(caminho, conteudo, "utf-8");
}