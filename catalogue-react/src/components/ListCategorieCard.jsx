import CategorieCard from "./CategorieCard.jsx";

export default function ListCategorieCard( {categories} ) {
    return (
        <section className="categorie">
            {categories.map((categorie) => (
                <CategorieCard key={categorie.id} {...categorie} />
            ))}
        </section>
    )
}