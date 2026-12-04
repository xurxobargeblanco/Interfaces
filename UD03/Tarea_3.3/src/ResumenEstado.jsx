
function ResumoEstado({ tarefas }) {

    const total = tarefas.length;

    return (
        <div className="d-flex justify-contente-between aling-items-centre mb-3">
            <p className="text-muted mb-0">Mostrando <span className="fw-bold text-dark">{total}</span> tarefas</p>
        </div>
    );
}

export default ResumoEstado;
