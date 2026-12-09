import { formatarData, PRIORIDADES } from '../utils/formatters.js'

export default function MissionCard({ tarefa, categoria, onToggle, onStart, onEdit, onDelete }) {
  const prazoVencido = tarefa.overdue
  return (
    <article className={`mission-row ${tarefa.status}`}>
      <button type="button" className={`check ${tarefa.status === 'concluida' ? 'on' : ''}`} aria-label={tarefa.status === 'concluida' ? 'Reabrir missão' : 'Concluir missão'} title={tarefa.status === 'concluida' ? 'Reabrir missão' : 'Concluir missão'} onClick={() => onToggle(tarefa)} />
      <div className="m-name"><strong>{tarefa.name}</strong><small>{tarefa.desc || 'Missão sem descrição'}</small></div>
      <span className={`chip prio-${tarefa.prio}`}>{PRIORIDADES[tarefa.prio] || 'Média'}</span>
      <span className="chip category-chip" style={{ '--c': categoria?.color || '#6b5aa8' }}>{categoria?.name || 'Sem categoria'}</span>
      <span className="m-line" />
      <span className={`m-due ${prazoVencido ? 'is-overdue' : ''}`}>{prazoVencido ? 'Atrasada · ' : ''}{formatarData(tarefa.date)}{tarefa.time ? ` · ${tarefa.time}` : ''}</span>
      <div className="m-acts">
        {tarefa.status === 'pendente' && <button type="button" title="Iniciar missão" aria-label="Iniciar missão" onClick={() => onStart(tarefa)}><i className="ico ico-play" /></button>}
        <button type="button" title="Editar missão" aria-label="Editar missão" onClick={() => onEdit(tarefa)}><i className="ico ico-pencil" /></button>
        <button type="button" title="Excluir missão" aria-label="Excluir missão" onClick={() => onDelete(tarefa)}><i className="ico ico-trash" /></button>
      </div>
    </article>
  )
}
