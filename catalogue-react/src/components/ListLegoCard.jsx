import LegoCard from "./LegoCard";
import {legos} from "../data/data.js"

export default function ListLegoCard() {
    return (
        <section className="offre">
            {legos.map((lego) => (
                <LegoCard key={lego.id} {...lego} />
            ))}
        </section>
    );
}