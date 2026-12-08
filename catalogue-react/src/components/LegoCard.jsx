import './LegoCard.css'

export default function LegoCard( {nom, prix, categorie, image}) {
    return (
        <div className="card">
            <img
                src={image}
                alt="Lego"
            />
            <div className="card-container">
                <h3>{nom}</h3>
                <p>{categorie} : {prix}</p>
            </div>
        </div>
    );
}
