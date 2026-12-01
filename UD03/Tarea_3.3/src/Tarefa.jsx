

import Tarefa from './Tarefa';

function ListaTareas({ tarefas, onCompletar, onEliminar }) {

  return (
    <section>
      <h2>As túas tarefas</h2>

      {tarefas.map(tarefa => (
        <Tarefa
          key={tarefa.id}
          tarefa={tarefa}
          onCompletar={onCompletar}
          onEliminar={onEliminar}
        />
      ))}

    </section>
  );
}

export default ListaTareas;
