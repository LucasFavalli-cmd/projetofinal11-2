import { useEffect, useState } from 'react'

const CORES = ['#7828E8', '#3D6BE8', '#1FA36A', '#E8742B', '#E8456B', '#FFC247']

export default function CategoryModal({ open, categoria, onClose, onSave, notify }) {
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [cor, setCor] = useState(CORES[0])
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    if (!open) return
    setNome(categoria?.name || '')
    setDescricao(categoria?.description || '')
    setCor(categoria?.color || CORES[0])
  }, [open, categoria])

  async function submit(event) {
    event.preventDefault()
    if (!nome.trim()) return notify('Informe um nome para a categoria.', 'error')
    setSalvando(true)
    try {
      await onSave({ name: nome.trim(), description: descricao.trim(), color: cor })
      onClose()
    } catch (erro) {
      notify(erro.message, 'error')
    } finally {
      setSalvando(false)
    }
  }

  if (!open) return null
  return (
    <div className="modal-overlay open" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="modal-container confirm-modal" role="dialog" aria-modal="true" aria-labelledby="modalCatTitle">
        <div className="modal-header"><h2 className="modal-title" id="modalCatTitle">{categoria ? 'Editar Categoria' : 'Nova Categoria'}</h2><button type="button" className="modal-close" aria-label="Fechar" onClick={onClose}><i className="ico ico-close" /></button></div>
        <form onSubmit={submit}>
          <div className="modal-body">
            <div className="form-group"><label htmlFor="catName">Nome *</label><input id="catName" value={nome} onChange={event => setNome(event.target.value)} maxLength={24} placeholder="Ex: Estudos" required /></div>
            <div className="form-group category-description-field"><label htmlFor="catDescription">Descrição</label><input id="catDescription" value={descricao} onChange={event => setDescricao(event.target.value)} maxLength={120} placeholder="Opcional" /></div>
            <div className="form-group category-color-field"><label>Cor</label><div className="swatches">{CORES.map(value => <button key={value} type="button" className={value === cor ? 'on' : ''} style={{ '--c': value }} aria-label={`Selecionar cor ${value}`} aria-pressed={value === cor} onClick={() => setCor(value)} />)}</div></div>
          </div>
          <div className="modal-footer"><button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button><button type="submit" className="btn-primary" disabled={salvando}>{salvando ? 'Salvando...' : categoria ? 'Salvar alterações' : 'Criar categoria'}</button></div>
        </form>
      </div>
    </div>
  )
}
