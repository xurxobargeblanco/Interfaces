import { useState } from 'react';
import './App.css';

import Cabeceira from './Cabeceira';
import Resumo from './Resumo';
import NovaTarefa from './NovaTarea';
import ListaTareas from './ListaTareas'

function App() {

  const [tarefas, setTarefas] = useState([
    { id: "t-001", texto: "Preparar a presentación", completed: false },
    { id: "t-002", texto: "Facer a compra da semana", completed: false },
    { id: "t-003", texto: "Ler 20 minutos", completed: true },
    { id: "t-004", texto: "Regar as plantas", completed: true }
  ]);

  function engadirTarefa(texto) {

  const novaTarefa = {
    id: crypto.randomUUID(), // ID aleatorio con
    texto: texto,
    completed: false
  };

  setTarefas([...tarefas, novaTarefa]);
}

  return (
    <>
    <Cabeceira></Cabeceira>
    <Resumo tarefas={tarefas}></Resumo>
    <NovaTarefa onEngadir={engadirTarefa}></NovaTarefa>
    
    </>
  );
}

export default App;