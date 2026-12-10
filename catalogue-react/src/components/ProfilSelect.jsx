export default function ProfilSelect({ choix, valeur, onChoixChange }) {
    return (
        <div>
            <label htmlFor="profil">Espace affiché</label>
            <select
                id="profil"
                value={valeur}
                onChange={(event) => onChoixChange(event.target.value)}
            >
                {choix.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.libelle}
                    </option>
                ))}
            </select>
        </div>
    );
}