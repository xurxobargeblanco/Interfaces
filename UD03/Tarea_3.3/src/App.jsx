import { useState } from 'react';
import './App.css';

import Cabeceira from './Cabeceira';
import Resumo from './Resumo';
import NovaTarefa from './NovaTarea';
import PeLista from './PeLista';
import ListaTareas from './ListaTareas';

function App() {

  const [tarefas, setTarefas] = useState([
    { id: "t-001", texto: "Preparar a presentación", completed: false },
    { id: "t-002", texto: "Facer a compra da semana", completed: false },
    { id: "t-003", texto: "Ler 20 minutos", completed: true },
    { id: "t-004", texto: "Regar as plantas", completed: true }
  ]);

  function engadirTarefa(texto) {

    const novaTarefa = {
      id: crypto.randomUUID(), // ID aleatorio con JS
      texto: texto,
      completed: false
    };

    setTarefas([...tarefas, novaTarefa]);
  }

  function completarTarefa(id) {
    setTarefas(
      tarefas.map(tarefa => tarefa.id === id ? { ...tarefa, completed: !tarefa.completed } : tarefa
      )
    );
  }

  function eliminarTarefa(id) {
    setTarefas( tarefas.filter(tarefa => tarefa.id !== id));
  }

  return (
    <>
    <Cabeceira></Cabeceira>
    <Resumo tarefas={tarefas}></Resumo>
    <NovaTarefa onEngadir={engadirTarefa}></NovaTarefa>
    <ListaTareas tarefas={tarefas} onCompletar={completarTarefa} onEliminar={eliminarTarefa}></ListaTareas> 
    <PeLista></PeLista>
    </>
  );
}

export default App;