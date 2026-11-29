import { useState } from 'react';
import './App.css';

import Cabeceira from './Cabeceira';
import Resumo from './Resumo';
import NovaTarea from './NovaTarea';
import ListaTareas from './ListaTareas';
import PeLista from './PeLista';

function App() {

  const [tarefas, setTarefas] = useState([
    { id: "t-001", texto: "Preparar a presentación", completed: false },
    { id: "t-002", texto: "Facer a compra da semana", completed: false },
    { id: "t-003", texto: "Ler 20 minutos", completed: true },
    { id: "t-004", texto: "Regar as plantas", completed: true }
  ]);

  return (
    <>
      <Cabeceira />
      <Resumo tarefas={tarefas} />
      <NovaTarea />
      <ListaTareas tarefas={tarefas} />
      <PeLista />
    </>
  );
}

export default App;