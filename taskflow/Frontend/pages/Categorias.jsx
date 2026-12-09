export default function Categorias({ categorias, tarefas, onCreate, onEdit, onDelete }) {
  return (
    <section className="page active" data-page="categorias">
      <div className="page-header">
        <img className="page-icon" src="/assets/03_categorias_folder 1.png" alt="" />
        <div className="header-content"><h2 className="page-main-title">Categorias</h2><p className="page-subtitle">Organize suas missões por tema</p></div>
        <button type="button" className="btn-primary btn-create-category" onClick={() => onCreate()}><i className="ico ico-plus" /><span>Nova Categoria</span></button>
      </div>
      <div className="categories-grid">
        {categorias.length ? categorias.map(categoria => {
          // A API original não envia essa contagem; ela é apenas uma informação visual da lista carregada.
          const total = tarefas.filter(tarefa => String(tarefa.cat) === String(categoria.id)).length
          return <article className="cat-card" style={{ '--c': categoria.color }} key={categoria.id}>
            <span className="cat-gem" />
            <div className="cat-card-info"><h3>{categoria.name}</h3><p>{total} {total === 1 ? 'missão' : 'missões'}</p></div>
            <div className="cat-card-actions"><button type="button" className="cat-action" aria-label={`Editar ${categoria.name}`} title="Editar categoria" onClick={() => onEdit(categoria)}><i className="ico ico-pencil" /></button><button type="button" className="cat-action" aria-label={`Excluir ${categoria.name}`} title="Excluir categoria" onClick={() => onDelete(categoria)}><i className="ico ico-trash" /></button></div>
          </article>
        }) : <div className="empty-state"><img className="empty-icon" src="/assets/03_categorias_folder 1.png" alt="" /><p>Você ainda não criou categorias.</p><button type="button" className="btn-secondary" onClick={() => onCreate()}>Criar primeira categoria</button></div>}
      </div>
    </section>
  )
}
