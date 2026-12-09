import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter.jsx";
import ListLegoCard from "../components/ListLegoCard.jsx";
import LegoFilters from "../components/LegoFilters.jsx";
import ListCategorieCard from "../components/ListCategorieCard.jsx";
import { useState, useEffect } from "react";

export default function HomePage({search, setSearch}) {
    /*API Call*/
    const [legos, setLegos] = useState([]);
    const [categories, setCategories] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/legos")
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => setLegos(data))
            .catch((error) => console.error("Chargement des LEGO", error));

        fetch("http://localhost:3001/categories")
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => setCategories(data))
            .catch((error) => console.error("Chargement des catégories", error));
    }, []);
    /*lego visible*/
    const [categorie, setCategorie] = useState("Toutes");
    const visibles = legos.filter((p) =>
        categorie === "Toutes" || p.categorie === categorie
    );
    /*compteur*/
    const total = visibles.reduce(
        (somme, lego) => somme + lego.prix,
        0
    );
    return (
        <>
            <SiteHeader search={search} setSearch={setSearch} />
            <main id="contenu">
                <section id="information"  className="information">
                    <div className="contenu">
                        <h1><strong>Partagez l'amour de la brique</strong></h1>
                        <p>Nous le savons bien, un cadeau LEGO® est tellement irrésistible qu’il est difficile de s’en
                            séparer. Mais rien ne vaut le plaisir de trouver le set LEGO idéal pour une personne qui
                            vous est chère et de passer du temps à le construire ensemble.</p>
                    </div>
                </section>
                <h2 id="boutique">Trouve le jouet idéal</h2>
                <LegoFilters
                    categorie={categorie}
                    onCategorieChange={setCategorie}
                />
                <p className="prix" role="status" aria-live="polite">
                    {visibles.length} lego(s) — {total} €
                </p>
                <ListLegoCard legos={visibles} search={search} />
                <h2 id="aide">Acheter par catégorie</h2>
                <p>Construction avancée, sets à exposer, sets de saison etc...</p>
                <ListCategorieCard categories={categories} />
            </main>
            <SiteFooter />
        </>
    );
}
