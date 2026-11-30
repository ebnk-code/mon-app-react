import { useState } from "react";

 

function Tache({ texte, onSupprimer }) {

  return (

    <li>

      {texte} <button onClick={onSupprimer}>Supprimer</button>

    </li>

  );

}

 

export default function App() {

  const [taches, setTaches] = useState(["Apprendre Git", "Comprendre Docker"]);

  const [nouvelle, setNouvelle] = useState("");

 

  function ajouter() {

    if (nouvelle.trim() === "") return;

    setTaches([...taches, nouvelle]);

    setNouvelle("");

  }

 

  return (

    <main>

      <h1>Ma liste de tâches</h1>

      <input

        value={nouvelle}

        onChange={(e) => setNouvelle(e.target.value)}

        placeholder="Nouvelle tâche"

      />

      <button onClick={ajouter}>Ajouter</button>

      <ul>

        {taches.map((t, i) => (

          <Tache

            key={i}

            texte={t}

            onSupprimer={() => setTaches(taches.filter((_, j) => j !== i))}

          />

        ))}

      </ul>

    </main>

  );

}

