import {
    progressoFile,
    conquistasFile
} from "../config/database.js";

import {
    lerArquivo,
    salvarArquivo
} from "../FuncoesAuxiliares/arquivoUtils.js";

// Regras de pontuação do TaskFlow.
const XP_POR_MISSAO = 20;
const XP_POR_NIVEL = 100;

// O nível é calculado pelo XP acumulado, independentemente das conquistas.
// Ex.: 0-99 XP = nível 1; 100-199 XP = nível 2; 200-299 XP = nível 3.
export function calcularProgressoDeNivel(progresso) {
    const xpTotal = Math.max(0, Number(progresso?.xpTotal) || 0);
    const nivel = Math.floor(xpTotal / XP_POR_NIVEL) + 1;
    const xpNoNivel = xpTotal % XP_POR_NIVEL;
    const xpFaltando = XP_POR_NIVEL - xpNoNivel;

    return {
        ...progresso,
        xpTotal,
        nivel,
        xpNoNivel,
        xpParaProximoNivel: XP_POR_NIVEL,
        xpFaltando,
        progressoNivelPercentual: Math.floor((xpNoNivel / XP_POR_NIVEL) * 100),
        proximoNivel: nivel + 1
    };
}

// Registra a conclusão de uma missão e concede recompensas.
export async function registrarMissaoConcluida(idTarefa) {
    const progresso = await lerArquivo(progressoFile);
    const conquistas = await lerArquivo(conquistasFile);

    // Impede que a mesma tarefa gere XP mais de uma vez.
    const idNormalizado = String(idTarefa);

    if (progresso.tarefasPontuadas.includes(idNormalizado)) {
        return {
            xpRecebido: 0,
            conquistasDesbloqueadas: [],
            progresso: calcularProgressoDeNivel(progresso)
        };
    }

    // Registra a tarefa como pontuada.
    progresso.tarefasPontuadas.push(idNormalizado);
    progresso.missoesConcluidas += 1;

    // Recompensa fixa por missão concluída.
    let xpRecebido = XP_POR_MISSAO;
    progresso.xpTotal += XP_POR_MISSAO;

    const conquistasDesbloqueadas = [];

    // Verifica conquistas e concede os bônus separadamente.
    for (const conquista of conquistas) {
        if (
            !conquista.desbloqueada &&
            progresso.missoesConcluidas >= conquista.metaTarefas
        ) {
            conquista.desbloqueada = true;
            conquista.dataDesbloqueio = new Date().toISOString();

            const bonusXP = Number(conquista.recompensaXP) || 0;
            progresso.xpTotal += bonusXP;
            xpRecebido += bonusXP;
            conquistasDesbloqueadas.push(conquista);
        }
    }

    // Atualiza os dados do nível com base no XP total.
    Object.assign(progresso, calcularProgressoDeNivel(progresso));

    await salvarArquivo(progressoFile, progresso);
    await salvarArquivo(conquistasFile, conquistas);

    return {
        xpRecebido,
        conquistasDesbloqueadas,
        progresso
    };
}
