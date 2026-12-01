function Resumo({ tarefas }) {

    const pendentes = tarefas.filter(tarefa => tarefa.completed === false).length;

    const completadas = tarefas.filter(tarefa => tarefa.completed === true).length

    const total = tarefas.length;

    const porcentaxe = total > 0 ? (completadas / total) * 100 : 0;

  return (
    <section>
        <h1>As túas tarefas</h1>
        <h2>{pendentes} tarefas pendentes</h2>
        <h3>{Math.round(porcentaxe)} % feito</h3>
        <h3>{total} en total</h3>
        <h3>{completadas} completadas</h3>
    </section>
  );

}

export default Resumo;