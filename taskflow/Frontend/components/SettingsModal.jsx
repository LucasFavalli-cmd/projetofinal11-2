import { useEffect, useState } from 'react'

const DEFAULT_SETTINGS = {
  dark: true,
  sound: true,
  xp: true,
  anim: true,
  notif: true,
  startPage: 'missoes',
}

export function carregarPreferencias() {
  try {
    const saved = JSON.parse(localStorage.getItem('taskflow-preferencias') || '{}')
    return { ...DEFAULT_SETTINGS, ...saved }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export default function SettingsModal({ open, settings, displayName, onClose, onSave, notify }) {
  const [draft, setDraft] = useState(settings)
  const [name, setName] = useState(displayName)

  useEffect(() => {
    if (open) {
      setDraft({ ...DEFAULT_SETTINGS, ...settings })
      setName(displayName)
    }
  }, [open, settings, displayName])

  function toggle(field) {
    setDraft(current => ({ ...current, [field]: !current[field] }))
  }

  function submit(event) {
    event.preventDefault()
    const cleanName = name.trim() || 'Aventureiro'
    onSave(draft, cleanName)
    notify('Configurações salvas!', 'success')
    onClose()
  }

  if (!open) return null
  return (
    <div className="modal-overlay open" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="modal-container settings-modal" role="dialog" aria-modal="true" aria-labelledby="modalConfigTitle">
        <div className="modal-header"><h2 className="modal-title" id="modalConfigTitle">Configurações</h2><button type="button" className="modal-close" aria-label="Fechar" onClick={onClose}><i className="ico ico-close" /></button></div>
        <form className="modal-body settings-body" onSubmit={submit}>
          <div className="settings-section">
            <h3 className="section-title">Preferências</h3>
            <SettingToggle name="Modo Escuro" description="Alterna entre o tema escuro e o claro" checked={draft.dark} onChange={() => toggle('dark')} />
            <SettingToggle name="Sons e Efeitos" description="Ativar sons de interface e feedback sonoro" checked={draft.sound} onChange={() => toggle('sound')} />
          </div>
          <div className="settings-section">
            <h3 className="section-title">Gamificação</h3>
            <SettingToggle name="Mostrar XP e Nível" description="Exibir indicadores de experiência na barra superior" checked={draft.xp} onChange={() => toggle('xp')} />
            <SettingToggle name="Animações de Interface" description="Transições suaves e efeitos visuais" checked={draft.anim} onChange={() => toggle('anim')} />
            <SettingToggle name="Notificações de Conquista" description="Avisar quando uma conquista for desbloqueada" checked={draft.notif} onChange={() => toggle('notif')} />
          </div>
          <div className="settings-section">
            <h3 className="section-title">Personalização</h3>
            <div className="setting-item"><div className="setting-info"><span className="setting-name">Nome de Exibição</span><span className="setting-desc">Como seu nome aparece no TaskFlow</span></div><input className="setting-input" value={name} onChange={event => setName(event.target.value)} maxLength={32} /></div>
            <div className="setting-item"><div className="setting-info"><span className="setting-name">Tela inicial padrão</span><span className="setting-desc">Página aberta ao entrar no aplicativo</span></div><select className="setting-input" value={draft.startPage} onChange={event => setDraft(current => ({ ...current, startPage: event.target.value }))}><option value="missoes">Minhas Missões</option><option value="dashboard">Dashboard</option></select></div>
          </div>
          <div className="modal-footer"><button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button><button type="submit" className="btn-primary"><span className="btn-text">Salvar Configurações</span></button></div>
        </form>
      </div>
    </div>
  )
}

function SettingToggle({ name, description, checked, onChange }) {
  return <div className="setting-item"><div className="setting-info"><span className="setting-name">{name}</span><span className="setting-desc">{description}</span></div><label className="toggle-switch"><input type="checkbox" checked={checked} onChange={onChange} /><span className="toggle-slider" /></label></div>
}
