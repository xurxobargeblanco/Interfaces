
function FiltroEstado({filtro,onCambiarFiltro}) {
    
    return (
        
        <div>
            <button onClick={() => onCambiarFiltro("todas")}>
                Todas
            </button>
            <button onClick={() => onCambiarFiltro("pendentes")}>
                Pendentes
            </button>
            <button onClick={() => onCambiarFiltro("feitas")}>
                Feitas
            </button>
        </div>

    );
}

export default FiltroEstado;