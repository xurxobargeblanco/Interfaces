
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
    <form onSubmit={Submit}>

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
