
function FiltroEstado({filtro,onCambiarFiltro}) {
    
    return (
        
        <div className="d-flex justify-content-center gap-2 mb-3">
            <button 
                className={`btn ${filtro === "todas" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => onCambiarFiltro("todas")}>
                    Todas
            </button>
            <button 
                className={`btn ${filtro === "pendentes" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => onCambiarFiltro("pendentes")}>
                    Pendentes
            </button>
            <button 
                className={`btn ${filtro === "feitas" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => onCambiarFiltro("feitas")}>
                    Feitas
            </button>
        </div>

    );
}

export default FiltroEstado;