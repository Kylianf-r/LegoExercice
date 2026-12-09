import './CategorieCard.css'

export default function CategorieCard( {nom, image} ) {
    return (
        <div className="card">
            <img
                src={image}
                alt="Lego"
            />
            <div className="card-container">
                <h3><strong>{nom}</strong></h3>
            </div>
        </div>
    );
}
