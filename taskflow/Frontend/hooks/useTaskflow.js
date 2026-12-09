import { useCallback, useEffect, useState } from 'react'
import {
  api,
  categoriaDaApi,
  categoriaParaApi,
  tarefaDaApi,
  tarefaParaApi,
} from '../utils/api.js'

const METADADOS_KEY = 'taskflow-metadados-visuais-v1'

function lerMetadadosLocais() {
  try {
    const valor = JSON.parse(localStorage.getItem(METADADOS_KEY) || '{}')
    return valor && typeof valor === 'object' && !Array.isArray(valor) ? valor : {}
  } catch {
    return {}
  }
}

function salvarMetadadosLocais(metadados) {
  try {
    localStorage.setItem(METADADOS_KEY, JSON.stringify(metadados))
  } catch {
    // A API continua armazenando os dados centrais mesmo se o navegador bloquear o LocalStorage.
  }
}

function guardarMetadadosDaTarefa(id, dados) {
  if (id === undefined || id === null) return
  const todos = lerMetadadosLocais()
  const chave = String(id)
  const anterior = todos[chave] || {}
  const atualizados = { ...anterior }

  for (const campo of ['prio', 'date', 'time', 'repeat', 'freq', 'status']) {
    if (Object.hasOwn(dados, campo)) atualizados[campo] = dados[campo]
  }

  // A conclusão verdadeira sempre vem do campo `concluida` do backend.
  if (dados.status === 'concluida' || dados.status === 'pendente') {
    atualizados.status = dados.status
  }

  todos[chave] = atualizados
  salvarMetadadosLocais(todos)
}

function removerMetadadosDaTarefa(id) {
  const todos = lerMetadadosLocais()
  delete todos[String(id)]
  salvarMetadadosLocais(todos)
}

export function useTaskflow() {
  const [tarefas, setTarefas] = useState([])
  const [categorias, setCategorias] = useState([])
  const [conquistas, setConquistas] = useState([])
  const [dashboard, setDashboard] = useState(null)
  const [progresso, setProgresso] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erroApi, setErroApi] = useState('')

  const atualizarDados = useCallback(async () => {
    setErroApi('')
    const [tarefasApi, categoriasApi, conquistasApi, dashboardApi, progressoApi] = await Promise.all([
      api.listarTarefas(),
      api.listarCategorias(),
      api.listarConquistas(),
      api.obterDashboard(),
      api.obterProgresso(),
    ])

    const metadados = lerMetadadosLocais()
    setTarefas(tarefasApi.map(tarefa => tarefaDaApi(tarefa, metadados[String(tarefa.id)] || {})))
    setCategorias(categoriasApi.map(categoriaDaApi))
    setConquistas(conquistasApi)
    setDashboard(dashboardApi)
    setProgresso(progressoApi)
  }, [])

  useEffect(() => {
    let ativo = true
    async function carregar() {
      try {
        await atualizarDados()
      } catch (erro) {
        if (ativo) setErroApi(erro.message)
      } finally {
        if (ativo) setCarregando(false)
      }
    }
    carregar()
    return () => { ativo = false }
  }, [atualizarDados])

  const executar = useCallback(async (acao) => {
    try {
      const resultado = await acao()
      await atualizarDados()
      return resultado
    } catch (erro) {
      setErroApi(erro.message)
      throw erro
    }
  }, [atualizarDados])

  const criarTarefa = (dados) => executar(async () => {
    const criada = await api.criarTarefa(tarefaParaApi(dados))
    guardarMetadadosDaTarefa(criada.id, dados)
    return criada
  })

  const atualizarTarefa = (id, dados) => executar(async () => {
    const atualizada = await api.atualizarTarefa(id, tarefaParaApi(dados))
    guardarMetadadosDaTarefa(id, dados)
    return atualizada
  })

  const excluirTarefa = (id) => executar(async () => {
    const resultado = await api.excluirTarefa(id)
    removerMetadadosDaTarefa(id)
    return resultado
  })

  const criarCategoria = (dados) => executar(() => api.criarCategoria(categoriaParaApi(dados)))
  const atualizarCategoria = (id, dados) => executar(() => api.atualizarCategoria(id, categoriaParaApi(dados)))
  const excluirCategoria = (id) => executar(() => api.excluirCategoria(id))

  return {
    tarefas,
    categorias,
    conquistas,
    dashboard,
    progresso,
    carregando,
    erroApi,
    limparErroApi: () => setErroApi(''),
    atualizarDados,
    criarTarefa,
    atualizarTarefa,
    excluirTarefa,
    criarCategoria,
    atualizarCategoria,
    excluirCategoria,
  }
}
