import { useState } from 'react';
import './App.css';

import Cabeceira from './Cabeceira';
import Resumo from './Resumo';
import NovaTarefa from './NovaTarea';
import PeLista from './PeLista';
import ListaTareas from './ListaTareas';
import FiltroEstado from './FiltroEstado';
import ResumoEstado from './ResumenEstado';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const [tarefas, setTarefas] = useState([
    { id: "t-001", texto: "Preparar a presentación", completed: false },
    { id: "t-002", texto: "Facer a compra da semana", completed: false },
    { id: "t-003", texto: "Ler 20 minutos", completed: true },
    { id: "t-004", texto: "Regar as plantas", completed: true }
  ]);

  const [filtro, setFiltro] = useState("todas");

  function engadirTarefa(texto) {
    const novaTarefa = {
      id: crypto.randomUUID(),
      texto: texto,
      completed: false
    };

    setTarefas([...tarefas, novaTarefa]);
  }

  function completarTarefa(id) {
    setTarefas(
      tarefas.map(tarefa =>
        tarefa.id === id
          ? { ...tarefa, completed: !tarefa.completed }
          : tarefa
      )
    );
  }

  function eliminarTarefa(id) {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  }

  let tarefasFiltradas;

  if (filtro === "todas") {
    tarefasFiltradas = tarefas
  } else if (filtro === "pendentes") {
    tarefasFiltradas = tarefas.filter((tarea) => tarea.completed === false)
  } else if (filtro === "feitas") {
    tarefasFiltradas = tarefas.filter((tarea) => tarea.completed === true)
  }

  return (
  <div className="container py-5">
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">

        <Cabeceira />

        <Resumo tarefas={tarefas} />

        <NovaTarefa Engadir={engadirTarefa} />

        <FiltroEstado
          filtro={filtro}
          onCambiarFiltro={setFiltro}
        />

        <ResumoEstado tarefas={tarefasFiltradas} />

        <ListaTareas
          tarefas={tarefasFiltradas}
          Completar={completarTarefa}
          Eliminar={eliminarTarefa}
        />

        <PeLista />

      </div>
    </div>
  </div>
);
}

export default App;