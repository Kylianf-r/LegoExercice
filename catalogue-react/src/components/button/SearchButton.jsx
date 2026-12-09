import './SearchButton.css'

export default function SearchButton({search , setSearch}) {
    return (
        <search className="nav-search-container">
            <form action="/recherche" method="get" className="search-form">
                <label htmlFor="nav-search"></label>
                <input
                    id="nav-search"
                    type="search"
                    name="q"
                    placeholder="Rechercher"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" aria-label="Rechercher">Recherche</button>
            </form>
        </search>
    )
}