import { useEffect, useState } from 'react'
import Background from './components/Background.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import MissionModal from './components/MissionModal.jsx'
import CategoryModal from './components/CategoryModal.jsx'
import SettingsModal, { carregarPreferencias } from './components/SettingsModal.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Missoes from './pages/Missoes.jsx'
import Categorias from './pages/Categorias.jsx'
import Conquistas from './pages/Conquistas.jsx'
import { useTaskflow } from './hooks/useTaskflow.js'
import './App.css'

const PAGE_DEFAULT = 'missoes'
const NAME_KEY = 'taskflow-nome-exibicao'

function carregarNome() {
  try { return localStorage.getItem(NAME_KEY) || 'Aventureiro' } catch { return 'Aventureiro' }
}

export default function App() {
  const dados = useTaskflow()
  const [entrou, setEntrou] = useState(false)
  const [pagina, setPagina] = useState(PAGE_DEFAULT)
  const [nome, setNome] = useState(carregarNome)
  const [preferencias, setPreferencias] = useState(carregarPreferencias)
  const [menuAberto, setMenuAberto] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [missionOpen, setMissionOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [confirmacao, setConfirmacao] = useState(null)
  const [confirmando, setConfirmando] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    document.body.classList.toggle('in-app', entrou)
    document.body.classList.toggle('light', !preferencias.dark)
    document.body.classList.toggle('no-anim', !preferencias.anim)
    document.body.classList.toggle('hide-xp', !preferencias.xp)
    return () => {
      document.body.classList.remove('in-app', 'light', 'no-anim', 'hide-xp')
    }
  }, [entrou, preferencias])

  useEffect(() => {
    function escape(event) {
      if (event.key === 'Escape') {
        setMissionOpen(false)
        setCategoryOpen(false)
        setSettingsOpen(false)
        setConfirmacao(null)
        setMenuAberto(false)
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [])

  function notificar(mensagem, tipo = 'info') {
    const id = `${Date.now()}-${Math.random()}`
    setToasts(current => [...current, { id, mensagem, tipo }])
    window.setTimeout(() => setToasts(current => current.filter(item => item.id !== id)), 3600)
  }

  function tocarSom(frequenciaInicial = 660, frequenciaFinal = 880) {
    if (!preferencias.sound) return
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (!AudioContextClass) return
      const audio = new AudioContextClass()
      const oscillator = audio.createOscillator()
      const gain = audio.createGain()
      oscillator.type = 'square'
      gain.gain.value = 0.035
      oscillator.connect(gain)
      gain.connect(audio.destination)
      oscillator.frequency.setValueAtTime(frequenciaInicial, audio.currentTime)
      oscillator.frequency.setValueAtTime(frequenciaFinal, audio.currentTime + 0.08)
      oscillator.start()
      oscillator.stop(audio.currentTime + 0.18)
      oscillator.onended = () => audio.close()
    } catch {
      // O som é um recurso opcional; falhas de áudio não impedem o uso do app.
    }
  }

  function entrarNoAplicativo() {
    setPagina(preferencias.startPage || PAGE_DEFAULT)
    setEntrou(true)
    tocarSom()
  }

  function atualizarNome(novoNome) {
    const nomeFinal = novoNome.trim() || 'Aventureiro'
    setNome(nomeFinal)
    try { localStorage.setItem(NAME_KEY, nomeFinal) } catch { /* preferência não disponível */ }
  }

  function salvarPreferencias(novasPreferencias, novoNome) {
    setPreferencias(novasPreferencias)
    atualizarNome(novoNome)
    try { localStorage.setItem('taskflow-preferencias', JSON.stringify(novasPreferencias)) } catch { /* preferência não disponível */ }
    tocarSom()
  }

  function navegar(destino) {
    if (destino === 'configuracoes') {
      setSettingsOpen(true)
      return
    }
    setPagina(destino)
    setMenuAberto(false)
  }

  function abrirCriacaoMissao() {
    setEditingTask(null)
    setMissionOpen(true)
  }

  function abrirEdicaoMissao(tarefa) {
    setEditingTask(tarefa)
    setMissionOpen(true)
  }

  async function salvarMissao(dadosFormulario) {
    const resultado = editingTask
      ? await dados.atualizarTarefa(editingTask.id, dadosFormulario)
      : await dados.criarTarefa(dadosFormulario)
    setMissionOpen(false)
    setEditingTask(null)
    if (resultado?.xpRecebido > 0) {
      notificar(`Missão concluída! Recompensa total: +${resultado.xpRecebido} XP`, 'success')
      tocarSom(880, 1320)
    } else {
      notificar(editingTask ? 'Missão atualizada!' : 'Nova missão criada!', 'success')
    }
    const novasConquistas = resultado?.conquistasDesbloqueadas || []
    if (preferencias.notif && novasConquistas.length) {
      novasConquistas.forEach(conquista => notificar(`Conquista desbloqueada: ${conquista.nome}`, 'success'))
    }
  }

  async function alterarStatus(tarefa, novoStatus) {
    try {
      const resultado = await dados.atualizarTarefa(tarefa.id, { ...tarefa, status: novoStatus })
      if (resultado?.xpRecebido > 0) {
        notificar(`Missão concluída! Recompensa total: +${resultado.xpRecebido} XP`, 'success')
        tocarSom(880, 1320)
      } else if (novoStatus === 'concluida') {
        notificar('Missão concluída. O XP desta missão já havia sido contabilizado.', 'info')
      } else {
        notificar(novoStatus === 'andamento' ? 'Missão iniciada!' : 'Missão reaberta.', 'success')
      }
      const novasConquistas = resultado?.conquistasDesbloqueadas || []
      if (preferencias.notif && novasConquistas.length) {
        novasConquistas.forEach(conquista => notificar(`Conquista desbloqueada: ${conquista.nome}`, 'success'))
      }
    } catch (erro) {
      notificar(erro.message || 'Não foi possível atualizar a missão.', 'error')
    }
  }

  function confirmarExclusaoMissao(tarefa) {
    setConfirmacao({
      kind: 'task',
      id: tarefa.id,
      title: 'Confirmar Exclusão',
      message: `Tem certeza que deseja excluir a missão “${tarefa.name}”? Esta ação não pode ser desfeita.`,
    })
  }

  function confirmarExclusaoCategoria(categoria) {
    setConfirmacao({
      kind: 'category',
      id: categoria.id,
      title: 'Excluir categoria',
      message: `Deseja excluir a categoria “${categoria.name}”? O servidor não permite excluir categorias vinculadas a missões.`,
    })
  }

  async function executarExclusao() {
    if (!confirmacao) return
    setConfirmando(true)
    try {
      if (confirmacao.kind === 'task') await dados.excluirTarefa(confirmacao.id)
      else await dados.excluirCategoria(confirmacao.id)
      notificar(confirmacao.kind === 'task' ? 'Missão excluída.' : 'Categoria excluída.', 'success')
      setConfirmacao(null)
    } catch (erro) {
      notificar(erro.message, 'error')
    } finally {
      setConfirmando(false)
    }
  }

  function abrirCriacaoCategoria() {
    setEditingCategory(null)
    setCategoryOpen(true)
  }

  function abrirEdicaoCategoria(categoria) {
    setEditingCategory(categoria)
    setCategoryOpen(true)
  }

  async function salvarCategoria(formulario) {
    if (editingCategory) await dados.atualizarCategoria(editingCategory.id, formulario)
    else await dados.criarCategoria(formulario)
    setCategoryOpen(false)
    setEditingCategory(null)
    notificar(editingCategory ? 'Categoria atualizada!' : 'Categoria criada!', 'success')
  }

  const level = dados.progresso?.nivel ?? 1

  return (
    <>
      <Background />
      {!entrou ? (
        <WelcomeScreen onEnter={entrarNoAplicativo} displayName={nome} onDisplayNameChange={atualizarNome} notify={notificar} />
      ) : (
        <div className="screen active" id="mainScreen">
          <Sidebar
            activePage={pagina}
            onNavigate={navegar}
            userName={nome}
            level={level}
            menuOpen={menuAberto}
            onOpenSettings={() => setSettingsOpen(true)}
          />
          <TopBar
            activePage={pagina}
            progresso={dados.progresso}
            conquistas={dados.conquistas}
            userName={nome}
            onToggleMenu={() => setMenuAberto(open => !open)}
            onOpenSettings={() => setSettingsOpen(true)}
            onLogout={() => { setEntrou(false); setMenuAberto(false) }}
          />
          <main className="main-content" id="mainContent">
            {dados.erroApi && <div className="api-alert" role="alert"><div><strong>Não foi possível conversar com o servidor.</strong><span>{dados.erroApi}</span><small>Confira se o backend está rodando em localhost:3000.</small></div><button type="button" className="btn-secondary" onClick={() => dados.atualizarDados().catch(erro => notificar(erro.message, 'error'))}>Tentar novamente</button></div>}
            {dados.carregando ? <div className="empty-state api-loading"><span className="loading-orb" /><p>Carregando sua jornada...</p></div> : <>
              {pagina === 'dashboard' && <Dashboard tarefas={dados.tarefas} categorias={dados.categorias} dashboard={dados.dashboard} progresso={dados.progresso} onToggle={tarefa => alterarStatus(tarefa, tarefa.status === 'concluida' ? 'pendente' : 'concluida')} onStart={tarefa => alterarStatus(tarefa, 'andamento')} onEdit={abrirEdicaoMissao} onDelete={confirmarExclusaoMissao} />}
              {pagina === 'missoes' && <Missoes tarefas={dados.tarefas} categorias={dados.categorias} dashboard={dados.dashboard} onCreate={abrirCriacaoMissao} onToggle={tarefa => alterarStatus(tarefa, tarefa.status === 'concluida' ? 'pendente' : 'concluida')} onStart={tarefa => alterarStatus(tarefa, 'andamento')} onEdit={abrirEdicaoMissao} onDelete={confirmarExclusaoMissao} />}
              {pagina === 'categorias' && <Categorias categorias={dados.categorias} tarefas={dados.tarefas} onCreate={abrirCriacaoCategoria} onEdit={abrirEdicaoCategoria} onDelete={confirmarExclusaoCategoria} />}
              {pagina === 'conquistas' && <Conquistas conquistas={dados.conquistas} progresso={dados.progresso} />}
            </>}
          </main>
          <button type="button" className={`mobile-sidebar-backdrop ${menuAberto ? 'visible' : ''}`} aria-label="Fechar menu" onClick={() => setMenuAberto(false)} />
        </div>
      )}

      <MissionModal open={missionOpen} tarefa={editingTask} categorias={dados.categorias} xpPorMissao={20} onClose={() => { setMissionOpen(false); setEditingTask(null) }} onSave={salvarMissao} notify={notificar} />
      <CategoryModal open={categoryOpen} categoria={editingCategory} onClose={() => { setCategoryOpen(false); setEditingCategory(null) }} onSave={salvarCategoria} notify={notificar} />
      <SettingsModal open={settingsOpen} settings={preferencias} displayName={nome} onClose={() => setSettingsOpen(false)} onSave={salvarPreferencias} notify={notificar} />
      <ConfirmModal open={Boolean(confirmacao)} title={confirmacao?.title || ''} message={confirmacao?.message || ''} onCancel={() => setConfirmacao(null)} onConfirm={executarExclusao} loading={confirmando} />
      <div className="toast-container" id="toastContainer" aria-live="polite">
        {toasts.map(item => <div className={`toast ${item.tipo}`} key={item.id}>{item.mensagem}</div>)}
      </div>
    </>
  )
}
