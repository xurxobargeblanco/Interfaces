
import Tarefa from './Tarefa';

function ListaTareas({ tarefas, Completar, Eliminar }) {

  return (
    <section className="mb-4">

      <h2 className="h5 fw-bold mb-3">A túa lista</h2>

      <div className="d-flex flex-column gap-2">

        {tarefas.map(tarefa => (
          <Tarefa
            key={tarefa.id}
            tarefa={tarefa}
            Completar={Completar}
            Eliminar={Eliminar}
          />
        ))}

        {tarefas.length === 0 && (
          <div className="alert alert-light text-center border">
            Non hai tarefas para mostrar.
          </div>
        )}

      </div>

    </section>
  );
}

export default ListaTareas;

