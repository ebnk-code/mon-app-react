import { useState, useEffect } from "react";

export default function App() {
const [taches, setTaches] = useState([]);
const [nouvelle, setNouvelle] = useState("");
 // Au chargement de la page : récupérer les tâches
 useEffect(() => {
 fetch("/api/taches")
 .then((r) => r.json())
 .then(setTaches);
 }, []);

 async function ajouter() {
 if (nouvelle.trim() === "") return;
 const r = await fetch("/api/taches", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ texte: nouvelle }),
 });
 const tache = await r.json();
 setTaches([...taches, tache]);
 setNouvelle("");
 }

 async function supprimer(id) {
 await fetch(`/api/taches/${id}`, { method: "DELETE" });
 setTaches(taches.filter((t) => t.id !== id));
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
 {taches.map((t) => (
 <li key={t.id}>
 {t.texte} <button onClick={() => supprimer(t.id)}>Supprimer</button>
 </li>
))}
 </ul>
 </main>
 );
}