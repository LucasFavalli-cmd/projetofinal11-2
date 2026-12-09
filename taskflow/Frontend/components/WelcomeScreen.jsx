import { useState } from 'react'

export default function WelcomeScreen({ onEnter, displayName, onDisplayNameChange, notify }) {
  const [formOpen, setFormOpen] = useState(false)
  const [mode, setMode] = useState('register')
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('username') || '').trim()
    const email = String(form.get('email') || '').trim()
    const password = String(form.get('password') || '')
    const confirmation = String(form.get('confirmPassword') || '')

    if (mode === 'register' && !name) return notify('Informe um nome de usuário.', 'error')
    if (!/^\S+@\S+\.\S+$/.test(email)) return notify('Informe um e-mail válido.', 'error')
    if (password.length < 4) return notify('A senha precisa ter pelo menos 4 caracteres.', 'error')
    if (mode === 'register' && password !== confirmation) return notify('As senhas não são iguais.', 'error')

    const chosenName = mode === 'register' ? name : (displayName || 'Aventureiro')
    onDisplayNameChange(chosenName)
    notify(`Bem-vindo, ${chosenName}!`, 'success')
    onEnter()
  }

  return (
    <div className="screen active" id="welcomeScreen">
      <header className="welcome-top">
        <img src="/assets/Group 267.png" alt="TaskFlow" className="logo-image" />
      </header>
      <div className={`welcome-container ${formOpen ? 'auth-open' : ''}`}>
        <div className="welcome-left">
          <div className="knight-container">
            <img src="/assets/cavaleiro_capa_loop.gif" alt="Cavaleiro animado" className="knight-sprite" />
          </div>
        </div>
        <section className="welcome-hero">
          <h1 className="title-pixel">Bem vindo ao <span>TaskFlow!</span></h1>
          <p className="subtitle-modern">Organize suas tarefas e suas metas, gamificando e avançando no seu próprio jogo!</p>
          <ul className="benefits-section">
            <li className="benefit-card">Gerencie<br />suas tarefas</li>
            <li className="benefit-card">Acompanhe<br />seu progresso</li>
            <li className="benefit-card">Complete<br />desafios</li>
          </ul>
          <button type="button" className="btn-primary btn-start" onClick={() => setFormOpen(true)}>
            <i className="ico ico-play" />Começar Agora
          </button>
        </section>
        <div className="auth-card">
          <div className="auth-header">
            <img src="/assets/04_conquistas_trophy 1.png" alt="" className="trophy-img" />
            <div className="auth-head-text">
              <h2 className="auth-title">{mode === 'register' ? 'Criar Conta' : 'Entrar'}</h2>
              <p className="auth-subtitle">{mode === 'register' ? 'Junte-se à nossa jornada!' : 'Continue sua aventura!'}</p>
            </div>
          </div>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {mode === 'register' && <div className="form-group">
              <label htmlFor="username">Nome de Usuário</label>
              <div className="input-wrapper"><i className="ico ico-user" /><input id="username" name="username" placeholder="Nome de Usuário" autoComplete="username" /></div>
            </div>}
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <div className="input-wrapper"><i className="ico ico-mail" /><input id="email" name="email" type="email" placeholder="Email" autoComplete="email" required /></div>
            </div>
            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <div className="input-wrapper">
                <i className="ico ico-lock" />
                <input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Senha" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required />
                <button type="button" className="toggle-password" aria-label="Mostrar ou ocultar senha" onClick={() => setShowPassword(value => !value)}><i className="ico ico-eye" /></button>
              </div>
            </div>
            {mode === 'register' && <div className="form-group">
              <label htmlFor="confirmPassword">Confirmar Senha</label>
              <div className="input-wrapper"><i className="ico ico-lock" /><input id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirmar Senha" autoComplete="new-password" /></div>
            </div>}
            <button type="submit" className="btn-primary btn-auth"><i className="ico ico-rocket" /><span className="btn-text">{mode === 'register' ? 'Cadastrar-se' : 'Entrar'}</span></button>
          </form>
          <div className="auth-toggle"><p><span>{mode === 'register' ? 'Já possui uma conta?' : 'Ainda não tem conta?'}</span> <button type="button" className="toggle-link" onClick={() => setMode(current => current === 'register' ? 'login' : 'register')}>{mode === 'register' ? 'Entrar' : 'Criar conta'}</button></p></div>
          <p className="demo-note">Acesso demonstrativo para apresentação do projeto.</p>
        </div>
      </div>
    </div>
  )
}
