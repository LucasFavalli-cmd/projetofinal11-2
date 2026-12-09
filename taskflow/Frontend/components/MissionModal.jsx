import { useEffect, useMemo, useState } from 'react'
import { PRIORIDADES, STATUS } from '../utils/formatters.js'

const FORM_PADRAO = {
  name: '', desc: '', cat: '', prio: 'media', date: '', time: '',
  repeat: 'unica', freq: 'semanal', status: 'pendente',
}

export default function MissionModal({ open, tarefa, categorias, xpPorMissao = 20, onClose, onSave, notify }) {
  const [form, setForm] = useState(FORM_PADRAO)
  const [salvando, setSalvando] = useState(false)
  const categoriaSelecionada = useMemo(() => categorias.find(cat => String(cat.id) === String(form.cat)), [categorias, form.cat])
  const editing = Boolean(tarefa)

  useEffect(() => {
    if (!open) return
    setForm(tarefa ? {
      name: tarefa.name || '', desc: tarefa.desc || '', cat: tarefa.cat ?? '',
      prio: tarefa.prio || 'media', date: tarefa.date || '', time: tarefa.time || '',
      repeat: tarefa.repeat || 'unica', freq: tarefa.freq || 'semanal',
      status: tarefa.status || 'pendente',
    } : FORM_PADRAO)
  }, [open, tarefa])

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) return notify('Dê um nome para a missão.', 'error')
    if (form.date && !/^\d{4}-\d{2}-\d{2}$/.test(form.date)) return notify('Confira a data de vencimento.', 'error')
    setSalvando(true)
    try {
      await onSave({ ...form, name: form.name.trim(), desc: form.desc.trim(), cat: form.cat || '' })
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
      <div className="modal-container mission-modal" role="dialog" aria-modal="true" aria-labelledby="modalNovaMissaoTitle">
        <div className="modal-header">
          <h2 className="modal-title" id="modalNovaMissaoTitle">{editing ? 'Editar Missão' : 'Nova Missão'}</h2>
          <button type="button" className="modal-close" aria-label="Fechar" onClick={onClose}><i className="ico ico-close" /></button>
        </div>
        <div className="modal-body">
          <div className="modal-left">
            <form className="mission-form" onSubmit={submit}>
              <div className="form-row"><div className="form-group"><label htmlFor="missionName">Nome da Missão *</label><input id="missionName" name="name" value={form.name} onChange={change} placeholder="Ex: Estudar para a prova" required maxLength={80} /></div></div>
              <div className="form-row"><div className="form-group"><label htmlFor="missionPriority">Prioridade *</label><select id="missionPriority" name="prio" value={form.prio} onChange={change} required><option value="baixa">Baixa</option><option value="media">Média</option><option value="alta">Alta</option></select></div></div>
              <div className="form-row"><div className="form-group"><label htmlFor="missionDescription">Descrição</label><textarea id="missionDescription" name="desc" value={form.desc} onChange={change} placeholder="Detalhes e objetivos da missão..." rows="4" maxLength={500} /></div></div>
              <div className="form-row"><div className="form-group"><label htmlFor="missionCategory">Categoria</label><select id="missionCategory" name="cat" value={form.cat} onChange={change}><option value="">Sem categoria</option>{categorias.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select></div></div>
              <div className="form-row"><div className="form-group"><label htmlFor="missionRepeat">Repetição</label><select id="missionRepeat" name="repeat" value={form.repeat} onChange={change}><option value="unica">Apenas uma vez</option><option value="recorrente">Recorrente</option></select></div></div>
              {form.repeat === 'recorrente' && <div className="form-row"><div className="form-group"><label htmlFor="missionFrequency">Frequência</label><select id="missionFrequency" name="freq" value={form.freq} onChange={change}><option value="diaria">Diária</option><option value="semanal">Semanal</option><option value="mensal">Mensal</option></select></div></div>}
              <div className="form-row"><div className="form-group"><label htmlFor="missionDueDate">Data de Vencimento</label><input id="missionDueDate" name="date" type="date" value={form.date} onChange={change} /></div><div className="form-group"><label htmlFor="missionDueTime">Horário (opcional)</label><input id="missionDueTime" name="time" type="time" value={form.time} onChange={change} /></div></div>
              {editing && <div className="form-row"><div className="form-group"><label htmlFor="missionStatus">Status</label><select id="missionStatus" name="status" value={form.status} onChange={change}><option value="pendente">Pendente</option><option value="andamento">Em Andamento</option><option value="concluida">Concluída</option></select></div></div>}
              <div className="form-actions"><button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button><button type="submit" className="btn-primary" disabled={salvando}><span className="btn-text">{salvando ? 'Salvando...' : editing ? 'Salvar alterações' : 'Salvar Missão'}</span></button></div>
            </form>
          </div>
          <div className="modal-right">
            <div className="preview-scroll">
              <div className="scroll-header">
                <div className="scroll-title-area"><span className="scroll-category-preview" style={{ '--c': categoriaSelecionada?.color || '#6b5aa8' }}>{categoriaSelecionada?.name || 'Sem categoria'}</span><h3 className="scroll-mission-name">{form.name || 'Nome da Missão'}</h3></div>
                <div className="scroll-priority-badge" data-p={form.prio}><span className="priority-icon dot" /><span className="priority-text">{PRIORIDADES[form.prio]}</span></div>
              </div>
              <div className="scroll-body">
                <p className="scroll-description">{form.desc || 'Descrição da missão aparecerá aqui...'}</p>
                <div className="scroll-details">
                  <div className="detail-item"><span className="detail-label">Vencimento:</span><span>{form.date ? form.date.split('-').reverse().join('/') : 'Não definido'}</span></div>
                  <div className="detail-item"><span className="detail-label">Horário:</span><span>{form.time || 'Não definido'}</span></div>
                  <div className="detail-item"><span className="detail-label">Repetição:</span><span>{form.repeat === 'unica' ? 'Única' : `Recorrente · ${form.freq}`}</span></div>
                  <div className="detail-item"><span className="detail-label">Status:</span><span>{STATUS[form.status] || STATUS.pendente}</span></div>
                </div>
              </div>
              <div className="scroll-footer"><div className="scroll-rewards"><span className="reward-item"><img src="/assets/04_conquistas_trophy 1.png" alt="XP" className="reward-icon" /><span className="reward-value">+{xpPorMissao} XP</span></span></div><small className="xp-fixed-note">20 XP por missão na primeira conclusão. Conquistas concedem bônus adicionais.</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
