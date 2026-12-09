import { useState } from 'react'

export default function Conquistas({ conquistas, progresso }) {
  const [aba, setAba] = useState('desbloqueadas')
  const desbloqueadas = conquistas.filter(conquista => conquista.desbloqueada)
  const bloqueadas = conquistas.filter(conquista => !conquista.desbloqueada)
  const lista = aba === 'desbloqueadas' ? desbloqueadas : bloqueadas
  const missoesConcluidas = Number(progresso?.missoesConcluidas ?? 0)

  return (
    <section className="page active" data-page="conquistas">
      <div className="page-header">
        <img className="page-icon" src="/assets/04_conquistas_trophy 1.png" alt="" />
        <div className="header-content"><h2 className="page-main-title">Conquistas</h2><p className="page-subtitle">Suas recompensas e glórias conquistadas</p></div>
      </div>
      <div className="achievements-tabs">
        <button type="button" className={`tab-btn ${aba === 'desbloqueadas' ? 'active' : ''}`} onClick={() => setAba('desbloqueadas')}>Desbloqueadas ({desbloqueadas.length})</button>
        <button type="button" className={`tab-btn ${aba === 'bloqueadas' ? 'active' : ''}`} onClick={() => setAba('bloqueadas')}>Bloqueadas ({bloqueadas.length})</button>
      </div>
      <div className="achievements-grid">
        {lista.length ? lista.map(conquista => {
          const meta = Number(conquista.metaTarefas ?? 1)
          // A barra representa o progresso recebido do servidor; não desbloqueia conquistas no frontend.
          const percentual = meta > 0 ? Math.min(100, Math.round((missoesConcluidas / meta) * 100)) : 0
          const cor = conquista.cor || '#943DFF'
          return <article className={`ach ${conquista.desbloqueada ? 'on' : 'off'}`} key={conquista.id}>
            <img src="/assets/04_conquistas_trophy 1.png" alt="" />
            <div>
              <h3>{conquista.nome}</h3><p>{conquista.descricao}</p>
              <div className="mini-bar"><i style={{ width: `${conquista.desbloqueada ? 100 : percentual}%`, background: cor }} /></div>
              <small>{missoesConcluidas}/{meta} missões · {conquista.raridade || 'Conquista'}</small>
              <strong className="achievement-reward">+{Number(conquista.recompensaXP || 0)} XP de recompensa</strong>
            </div>
          </article>
        }) : <div className="empty-state"><img className="empty-icon" src="/assets/04_conquistas_trophy 1.png" alt="" /><p>{aba === 'desbloqueadas' ? 'Continue completando missões para desbloquear sua primeira conquista.' : 'Todas as conquistas já foram desbloqueadas!'}</p></div>}
      </div>
      <p className="achievement-note">Cada missão concluída concede 20 XP. As conquistas também concedem os bônus de XP definidos em suas recompensas.</p>
    </section>
  )
}
