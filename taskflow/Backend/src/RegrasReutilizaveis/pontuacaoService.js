
import {
    progressoFile,
    conquistasFile
} from "../config/database.js";

import {
    lerArquivo,
    salvarArquivo
} from "../FuncoesAuxiliares/arquivoUtils.js";

// Regras de pontuação
const XP_POR_MISSAO = 20;

// Registra a conclusão de uma missão e concede recompensas
export async function registrarMissaoConcluida(idTarefa) {
    const progresso = await lerArquivo(progressoFile);
    const conquistas = await lerArquivo(conquistasFile);

    // Impede que a mesma tarefa gere XP mais de uma vez
    const idNormalizado = String(idTarefa);

    if (progresso.tarefasPontuadas.includes(idNormalizado)) {
        return {
            xpRecebido: 0,
            conquistasDesbloqueadas: [],
            progresso
        };
    }

    // Registra a tarefa como pontuada
    progresso.tarefasPontuadas.push(idNormalizado);
    progresso.missoesConcluidas += 1;

    // Concede XP pela missão
    let xpRecebido = XP_POR_MISSAO;

    progresso.xpTotal += XP_POR_MISSAO;

    const conquistasDesbloqueadas = [];

    // Verifica se alguma conquista foi alcançada
    for (const conquista of conquistas) {
        if (
            !conquista.desbloqueada &&
            progresso.missoesConcluidas >= conquista.metaTarefas
        ) {
            conquista.desbloqueada = true;
            conquista.dataDesbloqueio = new Date().toISOString();

            // Concede a recompensa do troféu
            progresso.xpTotal += conquista.recompensaXP;
            xpRecebido += conquista.recompensaXP;

            conquistasDesbloqueadas.push(conquista);
        }
    }

    // O nível corresponde à quantidade de conquistas desbloqueadas
    progresso.nivel = conquistas.filter(
        conquista => conquista.desbloqueada
    ).length;

    // Salva as alterações
    await salvarArquivo(progressoFile, progresso);
    await salvarArquivo(conquistasFile, conquistas);

    return {
        xpRecebido,
        conquistasDesbloqueadas,
        progresso
    };
}
