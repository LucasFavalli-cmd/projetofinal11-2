function TaskCard({ tarefa, onComplete }) {
  return (
    <article>
      <h3>{tarefa.titulo}</h3>
      <p>{tarefa.descricao}</p>
      <span>{tarefa.concluida ? "Concluída" : "Pendente"}</span>
      {!tarefa.concluida && (
        <button onClick={() => onComplete(tarefa.id)}>
          Concluir
        </button>
      )}
    </article>
  );
}
export default TaskCard;
