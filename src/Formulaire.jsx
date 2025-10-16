import { useState } from 'react';

function Formulaire() {
  const [nom, setNom] = useState('');

  const handleSubmit = () => {
    alert(`Bonjour, ${nom} !`);
  };

  return (
    <div>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Entrez votre nom"
      />
      <button onClick={handleSubmit}>Soumettre</button>
    </div>
  );
}

export default Formulaire;