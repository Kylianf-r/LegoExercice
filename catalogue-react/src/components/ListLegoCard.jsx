import LegoCard from "./LegoCard";

export default function ListLegoCard({ legos, search }) {
    const filteredLegos = legos.filter(lego => lego.nom.toLowerCase().includes(search.toLowerCase()));
    return (
        <section className="offre">
            {filteredLegos.map((lego) => (
                <LegoCard key={lego.id} {...lego} />
            ))}
        </section>
    );
}