
function Tarefa({ tarefa, Completar, Eliminar }) {

  return (

    <article>
      <input
        type="checkbox"
        checked = {tarefa.completed}
        onChange={() => Completar(tarefa.id)}
      />

      <span>{tarefa.texto}</span>

      <button onClick={() => Eliminar(tarefa.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default Tarefa;