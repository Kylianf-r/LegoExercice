import './SiteNav.css'
import ThemeButton from '../button/ThemeButton'
import logo from '../../assets/logo-lego.jpg';
import SearchButton from "../button/SearchButton.jsx";
import {useEffect, useState} from "react";
import { NavLink } from "react-router";


export default function SiteNav({search , setSearch}) {
    /*darkmode*/
    const [sombre, setSombre] = useState(false);
    useEffect(() => {
        document.documentElement.classList.toggle("dark", sombre);
    }, [sombre]);
    return (
        <nav className="navbar">
            <NavLink to="/" className="logo-link">
                <img src={logo} alt="Accueil" className="logo" />
            </NavLink>
            <ul className="nav-links">
                <li><a href="/#information">Découvrir</a></li>
                <li><a href="/#boutique">Boutique</a></li>
                <li><a href="/#aide">Aide</a></li>
                <li><a href="/#" className="btn-noel">Noël</a></li>
            </ul>
            <SearchButton search={search} setSearch={setSearch} />
            <div className="nav-actions">
                <NavLink to="/inscription">S'inscrire</NavLink>
                <NavLink to="/panier">Panier</NavLink>
                <ThemeButton sombre={sombre} onToggle={() => setSombre(!sombre)} />
            </div>
        </nav>
    )
}