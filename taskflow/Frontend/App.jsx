
import { useState } from "react";

import Header from "./components/Header.jsx";
import Sidebar from "./components/sidebar.jsx";
import BottomNav from "./components/BottomNav.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import StatCard from "./components/StatCard.jsx";
import TaskCard from "./components/TaskCard.jsx";
import TaskForm from "./components/TaskForm.jsx";

import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      titulo: "Conhecer o TaskFlow",
      descricao: "Explorar as funcionalidades",
      concluida: true
    },
    {
      id: 2,
      titulo: "Organizar minhas tarefas",
      descricao: "Criar minha primeira missão",
      concluida: false
    }
  ]);

  const [filtro, setFiltro] = useState("todas");

  function adicionarTarefa(novaTarefa) {
    setTarefas(atual => [...atual, novaTarefa]);
  }

  function concluirTarefa(id) {
    setTarefas(atual =>
      atual.map(tarefa =>
        tarefa.id === id
          ? { ...tarefa, concluida: true }
          : tarefa
      )
    );
  }

  const concluidas = tarefas.filter(t => t.concluida).length;

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtro === "pendente") return !tarefa.concluida;
    if (filtro === "concluida") return tarefa.concluida;
    return true;
  });

  const progresso = tarefas.length
    ? Math.round((concluidas / tarefas.length) * 100)
    : 0;

  return (
    <>
      <Header />
      <Sidebar />

      <main id="inicio">
        <h2>Meu painel</h2>

        <StatCard titulo="Total de tarefas" valor={tarefas.length} />
        <StatCard titulo="Tarefas concluídas" valor={concluidas} />

        <ProgressBar valor={progresso} />

        <h2>Minhas missões</h2>

        <TaskForm onAdd={adicionarTarefa} />

        <FilterBar filtro={filtro} onChange={setFiltro} />

        {tarefasFiltradas.map(tarefa => (
          <TaskCard
            key={tarefa.id}
            tarefa={tarefa}
            onComplete={concluirTarefa}
          />
        ))}
      </main>

      <BottomNav />
    </>
  );
}

export default App;
