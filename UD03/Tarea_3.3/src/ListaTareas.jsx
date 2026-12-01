
import Tarefa from "./Tarefa";

function ListaTareas({ tarefas, onCompletar, onEliminar }) {

  return (
     <ListaTareas
        tarefas={tarefas}
        onCompletar={completarTarefa}
        onEliminar={eliminarTarefa}
    />
  );
}

export default ListaTareas;

