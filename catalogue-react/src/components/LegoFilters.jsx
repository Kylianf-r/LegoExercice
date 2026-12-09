
export default function LegoFilters({ categorie, onCategorieChange }) {
    return (
        <div className="controls">
            <label htmlFor="categorie">Catégorie : </label>
            <select
                id="categorie"
                value={categorie}
                onChange={(e) => onCategorieChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="Disney">Disney</option>
                <option value="Art">Art</option>
                <option value="Batiment">Batiment</option>
            </select>
        </div>
    );
}