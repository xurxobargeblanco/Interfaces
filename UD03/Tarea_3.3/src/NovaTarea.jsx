
import { useState } from 'react';

function NovaTarefa({ onEngadir }) {

  const [texto, setTexto] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (texto.trim() === '') return;

    onEngadir(texto);

    setTexto('');
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Escribe unha tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button type="submit">
        Engadir tarefa
      </button>

    </form>
  );
}

export default NovaTarefa;
