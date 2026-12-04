
function Resumo({ tarefas }) {

  const pendentes = tarefas.filter(tarefa => tarefa.completed === false).length;

  const completadas = tarefas.filter(tarefa => tarefa.completed === true).length;

  const total = tarefas.length;

  const porcentaxe = total > 0 ? (completadas / total) * 100 : 0;

  return (
    <section className="mb-4">

      <h2 className="fw-bold mb-3">As túas tarefas</h2>

      <div className="row g-3">

        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h3 className="text-primary fw-bold">{pendentes}</h3>
              <p className="text-muted mb-0">Pendentes</p>
            </div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h3 className="text-success fw-bold">{Math.round(porcentaxe)}%</h3>
              <p className="text-muted mb-0">Feito</p>
            </div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h3 className="fw-bold">{total}</h3>
              <p className="text-muted mb-0">En total</p>
            </div>
          </div>
        </div>

        <div className="col-6 col-md-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h3 className="text-success fw-bold">{completadas}</h3>
              <p className="text-muted mb-0">Completadas</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Resumo;
