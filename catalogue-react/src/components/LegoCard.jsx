import './LegoCard.css'
import image from '../assets/article1.jpg';


export default function LegoCard() {
    return (
        <div className="card">
            <img
                src={image}
                alt="Lego"
            />
            <div className="card-container">
                <h3>Tableau</h3>
                <p>Explore mountains, lakes, and alpine villages.</p>
            </div>
        </div>
    );
}
