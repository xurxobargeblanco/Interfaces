
function ResumoEstado({ tarefas }) {

    const total = tarefas.length;

    return (
        <div>
            <p>Mostrando {total} tarefas</p>
        </div>
    );
}

export default ResumoEstado;
