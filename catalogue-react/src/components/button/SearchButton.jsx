import './SearchButton.css'

export default function SearchButton() {
    return (
        <search className="nav-search-container">
            <form action="/recherche" method="get" className="search-form">
                <label htmlFor="nav-search"></label>
                <input id="nav-search" type="search" name="q" placeholder="Rechercher"/>
                <button type="submit" aria-label="Rechercher">Recherche</button>
            </form>
        </search>
    )
}