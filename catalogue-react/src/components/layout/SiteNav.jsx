import './SiteNav.css'
import ThemeButton from '../button/ThemeButton'
import logo from '../../assets/logo-lego.jpg';
import SearchButton from "../button/SearchButton.jsx";


export default function SiteNav() {
    return (
        <nav className="navbar">
            <a href="#" className="logo-link">
                <img
                    src={logo}
                    alt="Logo du site"
                    className="logo"
                />
            </a>
            <ul className="nav-links">
                <li><a href="#">Boutique</a></li>
                <li><a href="#">Découvrir</a></li>
                <li><a href="#">Aide</a></li>
                <li><a href="#" className="btn-noel">Noël</a></li>
            </ul>
            <SearchButton />
            <div className="nav-actions">
                <a href="#">S'inscrire</a>
                <a href="#">Panier</a>
                <ThemeButton/>
            </div>
        </nav>
    )
}