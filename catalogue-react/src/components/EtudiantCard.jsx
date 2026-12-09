import './EtudiantCard.css'

export default function EtudiantCard( {id, nom, age}) {
    return (
        <div className="card">
            <div className="card-container">
                <h3>Etudiant : {id}</h3>
                <p className="p-card">{nom} : {age} ans.</p>
            </div>
        </div>
    );
}
