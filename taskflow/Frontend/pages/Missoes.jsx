import { useMemo, useState } from 'react'
import MissionCard from '../components/MissionCard.jsx'
import { mensagemProgresso } from '../utils/formatters.js'

const GROUPS = [
  { status: 'pendente', label: 'Pendentes', icon: '!', className: 'gi-pend', empty: 'Nenhuma missão pendente', image: '/assets/02_missoes_scroll 1.png' },
  { status: 'andamento', label: 'Em Andamento', icon: 'play', className: 'gi-prog', empty: 'Nenhuma missão em andamento', image: '/assets/02_missoes_scroll 1.png' },
  { status: 'concluida', label: 'Concluídas', icon: 'check', className: 'gi-done', empty: 'Nenhuma missão concluída ainda', image: '/assets/04_conquistas_trophy 1.png' },
]

export default function Missoes({ tarefas, categorias, dashboard, onCreate, onToggle, onStart, onEdit, onDelete }) {
  const [busca, setBusca] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('all')
  const [filtroPrioridade, setFiltroPrioridade] = useState('all')
  const [filtroCategoria, setFiltroCategoria] = useState('all')

  const filtradas = useMemo(() => tarefas.filter(tarefa => {
    const texto = `${tarefa.name} ${tarefa.desc}`.toLocaleLowerCase('pt-BR')
    const categoriaOk = filtroCategoria === 'all' || String(tarefa.cat) === String(filtroCategoria)
    return texto.includes(busca.toLocaleLowerCase('pt-BR'))
      && (filtroStatus === 'all' || tarefa.status === filtroStatus)
      && (filtroPrioridade === 'all' || tarefa.prio === filtroPrioridade)
      && categoriaOk
  }), [tarefas, busca, filtroStatus, filtroPrioridade, filtroCategoria])

  const total = Number(dashboard?.tarefas?.total ?? 0)
  const concluidas = Number(dashboard?.tarefas?.concluidas ?? 0)
  const restantes = Number(dashboard?.tarefas?.pendentes ?? 0)
  const percentual = total > 0 ? Math.round((concluidas / total) * 100) : 0

  return (
    <section className="page active" data-page="missoes">
      <div className="page-header">
        <img className="page-icon" src="/assets/02_missoes_scroll 1.png" alt="" />
        <div className="header-content"><h2 className="page-main-title">Minhas Missões</h2><p className="page-subtitle">Organize suas tarefas e complete suas missões!</p></div>
        <button type="button" className="btn-primary btn-create-mission" onClick={() => onCreate()}><i className="ico ico-plus" /><span>Nova Missão</span></button>
      </div>
      <div className="filters-section">
        <div className="search-box"><i className="ico ico-search search-icon" /><input type="search" className="search-input" placeholder="Buscar missões..." value={busca} onChange={event => setBusca(event.target.value)} /></div>
        <div className="filters-group">
          <label className="sel"><i className="ico ico-list" /><select className="filter-select" value={filtroStatus} onChange={event => setFiltroStatus(event.target.value)}><option value="all">Todos os Status</option><option value="pendente">Pendentes</option><option value="andamento">Em Andamento</option><option value="concluida">Concluídas</option></select></label>
          <label className="sel"><i className="ico ico-flag" /><select className="filter-select" value={filtroPrioridade} onChange={event => setFiltroPrioridade(event.target.value)}><option value="all">Todas Prioridades</option><option value="alta">Alta</option><option value="media">Média</option><option value="baixa">Baixa</option></select></label>
          <label className="sel"><img src="/assets/03_categorias_folder 1.png" alt="" className="sel-img" /><select className="filter-select" value={filtroCategoria} onChange={event => setFiltroCategoria(event.target.value)}><option value="all">Todas Categorias</option>{categorias.map(categoria => <option key={categoria.id} value={categoria.id}>{categoria.name}</option>)}</select></label>
        </div>
      </div>
      <div className="missions-container">
        {GROUPS.map(group => {
          const grupo = filtradas.filter(tarefa => tarefa.status === group.status)
          if (filtroStatus !== 'all' && filtroStatus !== group.status) return null
          return <div className="mission-group" id={`group-${group.status}`} key={group.status}>
            <div className="group-header"><h3 className="group-title"><span className={`group-icon ${group.className}`}>{group.icon === 'play' ? <i className="ico ico-play" /> : group.icon === 'check' ? <i className="ico ico-check" /> : group.icon}</span>{group.label}<span className="group-count">{grupo.length}</span></h3></div>
            <div className="missions-list">
              {grupo.length ? grupo.map(tarefa => <MissionCard key={tarefa.id} tarefa={tarefa} categoria={categorias.find(cat => String(cat.id) === String(tarefa.cat))} onToggle={onToggle} onStart={onStart} onEdit={onEdit} onDelete={onDelete} />) : <div className="empty-state"><img className="empty-icon" src={group.image} alt="" /><p>{group.empty}</p>{group.status === 'pendente' && tarefas.length === 0 && <button type="button" className="btn-secondary" onClick={() => onCreate()}>Criar primeira missão</button>}</div>}
            </div>
          </div>
        })}
      </div>
      <div className="progress-section">
        <div className="progress-cards">
          <div className="progress-card"><span className="progress-value">{total}</span><span className="progress-label">Total de Missões</span></div>
          <div className="progress-card"><span className="progress-value">{concluidas}</span><span className="progress-label">Concluídas</span></div>
          <div className="progress-card"><span className="progress-value">{restantes}</span><span className="progress-label">Restantes</span></div>
          <div className="progress-card highlight"><span className="progress-value">{percentual}%</span><span className="progress-label">Conclusão</span></div>
        </div>
        <div className="progress-bar-container"><div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${percentual}%` }} /></div></div>
        <div className="cheer"><img src="/assets/04_conquistas_trophy 1.png" alt="" /><span>{mensagemProgresso(percentual)}</span></div>
      </div>
    </section>
  )
}
