
import {
    tarefasFile,
    categoriasFile
} from "../config/database.js";
import { lerArquivo, salvarArquivo } from "../FuncoesAuxiliares/arquivoUtils.js";
import { registrarMissaoConcluida } from "../RegrasReutilizaveis/pontuacaoService.js";

// Consultar todas as tarefas
export async function listarTarefas(req, res, next) {
    try {
        const tarefas = await lerArquivo(tarefasFile);
        res.status(200).json(tarefas);
    } catch (erro) {
        next(erro);
    }
}

// Criar uma tarefa
export async function criarTarefa(req, res, next) {
    try {
        const {
    titulo,
    descricao = "",
    categoriaId = null
} = req.body;

        if (typeof titulo !== "string" || !titulo.trim()) {
            return res.status(400).json({
                mensagem: "O título da tarefa é obrigatório."
            });
        }

        if (typeof descricao !== "string") {
            return res.status(400).json({
                mensagem: "A descrição deve ser um texto."
            });
        }

        if (categoriaId !== null) {
    const categorias = await lerArquivo(categoriasFile);

    const categoriaExiste = categorias.some(
        categoria => String(categoria.id) === String(categoriaId)
    );

    if (!categoriaExiste) {
        return res.status(400).json({
            mensagem: "A categoria informada não existe."
        });
    }
}

        const tarefas = await lerArquivo(tarefasFile);

        const novaTarefa = {
            id: Date.now(),
            titulo: titulo.trim(),
            descricao: descricao.trim(),
            concluida: false,
            categoriaId: categoriaId,
        };

        tarefas.push(novaTarefa);

        await salvarArquivo(tarefasFile, tarefas);

        res.status(201).json(novaTarefa);
    } catch (erro) {
        next(erro);
    }
}

// Editar uma tarefa

export async function atualizarTarefa(req, res, next) {
    try {
        const { id } = req.params;
        const { titulo, descricao, concluida, categoriaId } = req.body;

        const tarefas = await lerArquivo(tarefasFile);

        const indice = tarefas.findIndex(
            tarefa => String(tarefa.id) === id
        );

        if (indice === -1) {
            return res.status(404).json({
                mensagem: "Tarefa não encontrada."
            });
        }

        if (
            titulo !== undefined &&
            (typeof titulo !== "string" || !titulo.trim())
        ) {
            return res.status(400).json({
                mensagem: "O título não pode ficar vazio."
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
            concluida !== undefined &&
            typeof concluida !== "boolean"
        ) {
            return res.status(400).json({
                mensagem: "O campo concluida deve ser verdadeiro ou falso."
            });
        }

        // Validar a categoria, caso uma tenha sido informada
if (categoriaId !== undefined && categoriaId !== null) {
    const categorias = await lerArquivo(categoriasFile);

    const categoriaExiste = categorias.some(
        categoria => String(categoria.id) === String(categoriaId)
    );

    if (!categoriaExiste) {
        return res.status(400).json({
            mensagem: "A categoria informada não existe."
        });
    }
}

        const tarefaAnterior = tarefas[indice];

        const estavaConcluida = tarefaAnterior.concluida === true;

        tarefas[indice] = {
            ...tarefaAnterior,
            ...(titulo !== undefined && { titulo: titulo.trim() }),
            ...(descricao !== undefined && { descricao: descricao.trim() }),
            ...(concluida !== undefined && { concluida }),
            ...(categoriaId !== undefined && { categoriaId })
        };

        let recompensa = null;

        // Concede XP somente na primeira transição para concluída
        if (!estavaConcluida && tarefas[indice].concluida === true) {
            recompensa = await registrarMissaoConcluida(
                tarefas[indice].id
            );
        }

        await salvarArquivo(tarefasFile, tarefas);

        res.status(200).json({
            ...tarefas[indice],
            ...(recompensa && {
                xpRecebido: recompensa.xpRecebido,
                conquistasDesbloqueadas: recompensa.conquistasDesbloqueadas
            })
        });

    } catch (erro) {
        next(erro);
    }
}


// Excluir uma tarefa
export async function excluirTarefa(req, res, next) {
    try {
        const { id } = req.params;

        const tarefas = await lerArquivo(tarefasFile);
        const tarefasAtualizadas = tarefas.filter(
            tarefa => String(tarefa.id) !== id
        );

        if (tarefas.length === tarefasAtualizadas.length) {
            return res.status(404).json({
                mensagem: "Tarefa não encontrada."
            });
        }

        await salvarArquivo(tarefasFile, tarefasAtualizadas);

        res.status(200).json({
            mensagem: "Tarefa excluída com sucesso."
        });
    } catch (erro) {
        next(erro);
    }
}
