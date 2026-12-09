export const PRIORIDADES = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
}

export const STATUS = {
  pendente: 'Pendente',
  andamento: 'Em andamento',
  concluida: 'Concluída',
}

export function formatarNumero(valor = 0) {
  return Number(valor || 0).toLocaleString('pt-BR')
}

export function formatarData(data) {
  if (!data) return 'Sem prazo'
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

export function mensagemProgresso(percentual = 0) {
  if (percentual >= 100) return 'Todas as missões concluídas! Excelente trabalho!'
  if (percentual >= 50) return 'Você está indo muito bem. Continue assim!'
  if (percentual > 0) return 'Cada missão concluída é um passo adiante.'
  return 'Toda grande jornada começa com a primeira missão.'
}
