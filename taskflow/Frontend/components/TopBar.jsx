import { useState } from 'react'
import { formatarNumero } from '../utils/formatters.js'

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  missoes: 'Minhas Missões',
  categorias: 'Categorias',
  conquistas: 'Conquistas',
}

export default function TopBar({ activePage, progresso, conquistas = [], userName, onToggleMenu, onOpenSettings, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const xpTotal = progresso?.xpTotal ?? 0
  const nivel = progresso?.nivel ?? 0
  const missoesConcluidas = Number(progresso?.missoesConcluidas ?? 0)
  const proximaConquista = conquistas
    .filter(conquista => !conquista.desbloqueada)
    .sort((a, b) => Number(a.metaTarefas || 0) - Number(b.metaTarefas || 0))[0]
  const meta = Number(proximaConquista?.metaTarefas || 0)
  const percentual = meta > 0 ? Math.min(100, Math.round((missoesConcluidas / meta) * 100)) : 100
  const textoProgresso = proximaConquista
    ? `${missoesConcluidas} / ${meta} missões para ${proximaConquista.nome}`
    : 'Todas as conquistas desbloqueadas'

  return (
    <header className="top-bar" id="topBar">
      <div className="hud-left">
        <button className="menu-toggle" type="button" aria-label="Abrir menu" onClick={onToggleMenu}><span className="hamburger" /></button>
        <h1 className="page-title">{PAGE_TITLES[activePage]}</h1>
      </div>
      <div className="hud-center">
        <div className="xp-bar-container" title={textoProgresso}>
          <div className="xp-labels"><span className="level-label">Nv. {nivel}</span><span className="xp-label">{formatarNumero(xpTotal)} XP acumulados</span></div>
          <div className="xp-bar-wrapper"><div className="xp-bar-bg"><div className="xp-bar-fill" style={{ width: `${percentual}%` }} /><div className="xp-bar-glow" /></div></div>
          <span className="xp-next-achievement">{textoProgresso}</span>
        </div>
      </div>
      <div className="hud-right">
        <div className="avatar-container">
          <button className="avatar-button" type="button" aria-label="Abrir menu do perfil" onClick={() => setDropdownOpen(open => !open)}>
            <img className="avatar" src="/assets/cavaleiro_capa_loop.gif" alt="" />
          </button>
          <div className={`avatar-dropdown ${dropdownOpen ? 'visible' : ''}`}>
            <div className="dropdown-header">
              <img className="dropdown-avatar" src="/assets/cavaleiro_capa_loop.gif" alt="" />
              <div className="dropdown-info"><span className="dropdown-name">{userName}</span><span className="dropdown-level">Nível {nivel} • {formatarNumero(xpTotal)} XP</span></div>
            </div>
            <div className="dropdown-divider" />
            <button type="button" className="dropdown-item" onClick={() => { setDropdownOpen(false); onOpenSettings() }}><img src="/assets/05_configuracoes_gear 1.png" alt="" className="dropdown-icon" /><span>Configurações</span></button>
            <button type="button" className="dropdown-item" onClick={() => { setDropdownOpen(false); onLogout() }}><i className="ico ico-logout dropdown-icon" /><span>Sair</span></button>
          </div>
        </div>
      </div>
    </header>
  )
}
