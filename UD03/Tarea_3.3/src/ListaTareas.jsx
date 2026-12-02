import Tarefa from './Tarefa';

function ListaTareas({ tarefas, Completar, Eliminar }) {

  return (
    <section>
      <h2>A túa lista</h2>

      {tarefas.map(tarefa => (
        <Tarefa
          key={tarefa.id}
          tarefa={tarefa}
          Completar={Completar}
          Eliminar={Eliminar}
        />
      ))}

    </section>
  );
}

export default ListaTareas;
