import EtudiantCard from "./EtudiantCard.jsx";

export default function ListEtudiantCard( {etudiants} ) {
    return (
        <section className="categorie">
            {etudiants.map((etudiant) => (
                <EtudiantCard key={etudiant.id} {...etudiant} />
            ))}
        </section>
    )
}