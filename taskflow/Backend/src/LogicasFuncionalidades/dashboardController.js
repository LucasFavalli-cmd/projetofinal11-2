import {
    progressoFile,
    conquistasFile,
    tarefasFile
} from "../config/database.js";

import { lerArquivo } from "../FuncoesAuxiliares/arquivoUtils.js";

// Consultar o progresso do jogador
export async function obterProgresso(req, res, next) {
    try {
        const progresso = await lerArquivo(progressoFile);

        res.status(200).json(progresso);
    } catch (erro) {
        next(erro);
    }
}

// Consultar informações gerais do dashboard
export async function obterDashboard(req, res, next) {
    try {
        const progresso = await lerArquivo(progressoFile);
        const conquistas = await lerArquivo(conquistasFile);
        const tarefas = await lerArquivo(tarefasFile);

        const conquistasDesbloqueadas = conquistas.filter(
            conquista => conquista.desbloqueada
        );

        const tarefasConcluidas = tarefas.filter(
            tarefa => tarefa.concluida
        );

        const tarefasPendentes = tarefas.filter(
            tarefa => !tarefa.concluida
        );

        res.status(200).json({
            jogador: {
                xpTotal: progresso.xpTotal,
                nivel: progresso.nivel,
                missoesConcluidas: progresso.missoesConcluidas
            },

            tarefas: {
                total: tarefas.length,
                concluidas: tarefasConcluidas.length,
                pendentes: tarefasPendentes.length
            },

            conquistas: {
                total: conquistas.length,
                desbloqueadas: conquistasDesbloqueadas.length,
                bloqueadas: conquistas.length - conquistasDesbloqueadas.length
            }
        });

    } catch (erro) {
        next(erro);
    }
}