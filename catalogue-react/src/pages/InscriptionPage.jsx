import ListEtudiantCard from "../components/ListEtudiantCard.jsx";
import {useEffect, useState} from "react";

export default function InscriptionPage({ profilActif }) {
    /*API Call*/
    const [etudiants, setEtudiants] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/etudiants")
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => setEtudiants(data))
            .catch((error) => console.error("Chargement des LEGO", error));
    }, []);
    const etudiantsVisibles = etudiants.filter((user) =>
        user.role === profilActif
    );
    const nombre = etudiantsVisibles.length;
    return(
        <main id="contenu">
            <section className="information">
                <div className="contenu">
                    <h1><strong>Partagez l'amour de la brique</strong></h1>
                    <p>Nous le savons bien, un cadeau LEGO® est tellement irrésistible qu’il est difficile de s’en
                        séparer. Mais rien ne vaut le plaisir de trouver le set LEGO idéal pour une personne qui
                        vous est chère et de passer du temps à le construire ensemble.</p>
                </div>
            </section>
            <h2>Nos étudiants à Lego</h2>
            <p>Espace : {profilActif}</p>
            <p>{nombre} : élément(s)</p>
            <ListEtudiantCard etudiants={etudiantsVisibles} />
        </main>
    )
}