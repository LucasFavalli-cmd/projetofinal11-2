import {
    categoriasFile,
    tarefasFile
} from "../config/database.js";
import {
    lerArquivo,
    salvarArquivo
} from "../FuncoesAuxiliares/arquivoUtils.js";

// Listar todas as categorias
export async function listarCategorias(req, res, next) {
    try {
        const categorias = await lerArquivo(categoriasFile);

        res.status(200).json(categorias);
    } catch (erro) {
        next(erro);
    }
}

// Cadastrar uma categoria
export async function criarCategoria(req, res, next) {
    try {
        const {
            nome,
            descricao = "",
            cor = "#943dff"
        } = req.body;

        if (typeof nome !== "string" || !nome.trim()) {
            return res.status(400).json({
                mensagem: "O nome da categoria é obrigatório."
            });
        }

        if (typeof descricao !== "string") {
            return res.status(400).json({
                mensagem: "A descrição deve ser um texto."
            });
        }

        if (typeof cor !== "string" || !cor.trim()) {
            return res.status(400).json({
                mensagem: "A cor deve ser um texto válido."
            });
        }

        const categorias = await lerArquivo(categoriasFile);

        const nomeExiste = categorias.some(
            categoria =>
                categoria.nome.toLowerCase() === nome.trim().toLowerCase()
        );

        if (nomeExiste) {
            return res.status(409).json({
                mensagem: "Já existe uma categoria com esse nome."
            });
        }

        const novaCategoria = {
            id: Date.now(),
            nome: nome.trim(),
            descricao: descricao.trim(),
            cor: cor.trim()
        };

        categorias.push(novaCategoria);

        await salvarArquivo(categoriasFile, categorias);

        res.status(201).json(novaCategoria);
    } catch (erro) {
        next(erro);
    }
}

// Editar uma categoria
export async function atualizarCategoria(req, res, next) {
    try {
        const { id } = req.params;
        const { nome, descricao, cor } = req.body;

        const categorias = await lerArquivo(categoriasFile);

        const indice = categorias.findIndex(
            categoria => String(categoria.id) === id
        );

        if (indice === -1) {
            return res.status(404).json({
                mensagem: "Categoria não encontrada."
            });
        }

        if (
            nome !== undefined &&
            (typeof nome !== "string" || !nome.trim())
        ) {
            return res.status(400).json({
                mensagem: "O nome não pode ficar vazio."
            });
        }

        if (
            descricao !== undefined &&
            typeof descricao !== "string"
        ) {
            return res.status(400).json({
                mensagem: "A descrição deve ser um texto."
            });
        }

        if (
            cor !== undefined &&
            (typeof cor !== "string" || !cor.trim())
        ) {
            return res.status(400).json({
                mensagem: "A cor deve ser um texto válido."
            });
        }

        if (nome !== undefined) {
            const nomeExiste = categorias.some(
                (categoria, posicao) =>
                    posicao !== indice &&
                    categoria.nome.toLowerCase() === nome.trim().toLowerCase()
            );

            if (nomeExiste) {
                return res.status(409).json({
                    mensagem: "Já existe outra categoria com esse nome."
                });
            }
        }

        categorias[indice] = {
            ...categorias[indice],
            ...(nome !== undefined && { nome: nome.trim() }),
            ...(descricao !== undefined && { descricao: descricao.trim() }),
            ...(cor !== undefined && { cor: cor.trim() })
        };

        await salvarArquivo(categoriasFile, categorias);

        res.status(200).json(categorias[indice]);
    } catch (erro) {
        next(erro);
    }
}

// Excluir uma categoria
export async function excluirCategoria(req, res, next) {
    try {
        const { id } = req.params;

        // Verificar se existem tarefas vinculadas à categoria
        const tarefas = await lerArquivo(tarefasFile);

        const categoriaEmUso = tarefas.some(
            tarefa => String(tarefa.categoriaId) === id
        );

        if (categoriaEmUso) {
            return res.status(409).json({
                mensagem: "Não é possível excluir esta categoria porque ela está vinculada a uma ou mais tarefas."
            });
        }

        const categorias = await lerArquivo(categoriasFile);

        const categoriasAtualizadas = categorias.filter(
            categoria => String(categoria.id) !== id
        );

        if (categorias.length === categoriasAtualizadas.length) {
            return res.status(404).json({
                mensagem: "Categoria não encontrada."
            });
        }

        await salvarArquivo(categoriasFile, categoriasAtualizadas);

        res.status(200).json({
            mensagem: "Categoria excluída com sucesso."
        });
    } catch (erro) {
        next(erro);
    }
}
