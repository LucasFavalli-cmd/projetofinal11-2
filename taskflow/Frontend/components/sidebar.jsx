const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '/assets/01_dashboard_home 1.png' },
  { id: 'missoes', label: 'Minhas Missões', icon: '/assets/02_missoes_scroll 1.png' },
  { id: 'categorias', label: 'Categorias', icon: '/assets/03_categorias_folder 1.png' },
  { id: 'conquistas', label: 'Conquistas', icon: '/assets/04_conquistas_trophy 1.png' },
]

export default function Sidebar({ activePage, onNavigate, userName, level, onOpenSettings, menuOpen }) {
  return (
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`} id="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo"><img src="/assets/Group 267.png" alt="TaskFlow" className="sidebar-logo-img" /></div>
      </div>
      <nav className="sidebar-nav" aria-label="Navegação principal">
        {NAV_ITEMS.map(item => (
          <button key={item.id} type="button" className={`nav-item ${activePage === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>
            <img src={item.icon} alt="" className="nav-icon" />
            <span>{item.label}</span>
            {activePage === item.id && <span className="nav-indicator" />}
          </button>
        ))}
        <button type="button" className="nav-item" onClick={onOpenSettings}>
          <img src="/assets/05_configuracoes_gear 1.png" alt="" className="nav-icon" />
          <span>Configurações</span>
        </button>
      </nav>
      <div className="sidebar-footer">
        <div className="user-info-mini">
          <img className="avatar-mini" src="/assets/cavaleiro_capa_loop.gif" alt="" />
          <div className="user-mini-info"><span className="user-name-mini">{userName}</span><span className="user-level-mini">Nv. {level}</span></div>
        </div>
      </div>
    </aside>
  )
}
