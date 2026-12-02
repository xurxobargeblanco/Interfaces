
function Tarefa({ tarefa, onCompletar, onEliminar }) {

  return (

    <article>
      <input
        type="checkbox"
        checked = {tarefa.completed}
        onChange={() => onCompletar(tarefa.id)}
      />

      <span>{tarefa.texto}</span>

      <button onClick={() => onEliminar(tarefa.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default Tarefa;