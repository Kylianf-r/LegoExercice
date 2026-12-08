import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter.jsx";
import ListLegoCard from "../components/ListLegoCard.jsx";
import {legos} from "../data/data.js";

export default function HomePage() {
    return (
        <>
            <SiteHeader />
            <main id="contenu">
                <section className="information">
                    <div className="contenu">
                        <h1><strong>Partagez l'amour de la brique</strong></h1>
                        <p>Nous le savons bien, un cadeau LEGO® est tellement irrésistible qu’il est difficile de s’en
                            séparer. Mais rien ne vaut le plaisir de trouver le set LEGO idéal pour une personne qui
                            vous est chère et de passer du temps à le construire ensemble.</p>
                    </div>
                </section>
                <h2>Trouve le jouet idéal</h2>
                <ListLegoCard legos={legos} />
                <section className="categorie">
                    <div className="contenu">
                        <h2>
                            Acheter par catégorie
                        </h2>
                        <p>Construction avancée, sets à exposer, sets de saison etc...</p>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </>
    );
}
