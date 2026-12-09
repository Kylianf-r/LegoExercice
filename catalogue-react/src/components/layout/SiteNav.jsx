import './SiteNav.css'
import ThemeButton from '../button/ThemeButton'
import logo from '../../assets/logo-lego.jpg';
import SearchButton from "../button/SearchButton.jsx";
import {useEffect, useState} from "react";

export default function SiteNav({search , setSearch}) {
    /*darkmode*/
    const [sombre, setSombre] = useState(false);
    useEffect(() => {
        document.documentElement.classList.toggle("dark", sombre);
    }, [sombre]);
    return (
        <nav className="navbar">
            <a href="HomePage.jsx" className="logo-link">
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
            <SearchButton search={search} setSearch={setSearch} />
            <div className="nav-actions">
                <a href="#">S'inscrire</a>
                <a href="#">Panier</a>
                <ThemeButton sombre={sombre} onToggle={() => setSombre(!sombre)} />
            </div>
        </nav>
    )
}