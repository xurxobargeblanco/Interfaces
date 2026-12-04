
import { useState } from 'react';

function NovaTarefa({ Engadir }) {

  const [texto, setTexto] = useState('');

  function Submit(e) {
    e.preventDefault();

    if (texto.trim() === '') return;

    Engadir(texto);

    setTexto('');
  }

  return (
    <form onSubmit={Submit} className="mb-4">

      <label className="form-label fw-semibold">
        Nova tarefa
      </label>

      <div className="input-group">

        <input
          type="text"
          className="form-control"
          placeholder="Escribe unha tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Engadir tarefa
        </button>

      </div>

    </form>
  );
}

export default NovaTarefa;

