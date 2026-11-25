function TaskForm({ onAdd }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const titulo = form.titulo.value.trim();

    if (!titulo) return;

    onAdd({
      id: Date.now(),
      titulo,
      descricao: form.descricao.value.trim(),
      concluida: false
    });

    form.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="titulo" placeholder="Nome da tarefa" required />
      <input name="descricao" placeholder="Descrição" />
      <button type="submit">Adicionar tarefa</button>
    </form>
  );
}
export default TaskForm;
