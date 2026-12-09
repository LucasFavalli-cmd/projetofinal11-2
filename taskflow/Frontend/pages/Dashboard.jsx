import MissionCard from '../components/MissionCard.jsx'
import { formatarNumero, mensagemProgresso } from '../utils/formatters.js'

export default function Dashboard({ tarefas, categorias, dashboard, progresso, onToggle, onStart, onEdit, onDelete }) {
  const proximas = tarefas
    .filter(tarefa => tarefa.status !== 'concluida')
    .sort((a, b) => (a.date || '9999-12-31').localeCompare(b.date || '9999-12-31'))
    .slice(0, 4)

  // O servidor fornece os totais. Esta porcentagem é apenas a representação visual deles.
  const total = Number(dashboard?.tarefas?.total ?? 0)
  const concluidas = Number(dashboard?.tarefas?.concluidas ?? 0)
  const percentual = total > 0 ? Math.round((concluidas / total) * 100) : 0

  const estatisticas = [
    [formatarNumero(total), 'Missões criadas'],
    [formatarNumero(concluidas), 'Concluídas'],
    [`Nv. ${progresso?.nivel ?? 0}`, 'Seu nível'],
  ]

  return (
    <section className="page active" data-page="dashboard">
      <div className="page-header">
        <img className="page-icon" src="/assets/01_dashboard_home 1.png" alt="" />
        <div className="header-content"><h2 className="page-main-title">Dashboard</h2><p className="page-subtitle">Um resumo da sua jornada</p></div>
      </div>
      <div className="dash-grid">
        {estatisticas.map(([valor, rotulo]) => <div className="dash-card" key={rotulo}><b>{valor}</b><span>{rotulo}</span></div>)}
      </div>
      <div className="progress-section dashboard-progress">
        <div className="progress-cards">
          <div className="progress-card"><span className="progress-value">{formatarNumero(total)}</span><span className="progress-label">Total de Missões</span></div>
          <div className="progress-card"><span className="progress-value">{formatarNumero(dashboard?.tarefas?.pendentes ?? 0)}</span><span className="progress-label">Restantes</span></div>
          <div className="progress-card highlight"><span className="progress-value">{percentual}%</span><span className="progress-label">Conclusão</span></div>
        </div>
        <div className="progress-bar-container"><div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: `${percentual}%` }} /></div></div>
        <div className="cheer"><img src="/assets/04_conquistas_trophy 1.png" alt="" /><span>{mensagemProgresso(percentual)}</span></div>
      </div>
      <div className="mission-group dashboard-next">
        <div className="group-header"><h3 className="group-title"><span className="group-icon gi-pend">!</span> Próximas missões</h3></div>
        <div className="missions-list">
          {proximas.length ? proximas.map(tarefa => <MissionCard key={tarefa.id} tarefa={tarefa} categoria={categorias.find(cat => String(cat.id) === String(tarefa.cat))} onToggle={onToggle} onStart={onStart} onEdit={onEdit} onDelete={onDelete} />) : <div className="empty-state"><p>Nenhuma missão em aberto. Hora de criar uma nova aventura!</p></div>}
        </div>
      </div>
    </section>
  )
}
