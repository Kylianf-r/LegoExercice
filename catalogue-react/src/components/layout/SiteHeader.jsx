import './SiteHeader.css'
import SiteNav from "./SiteNav.jsx";

export default function SiteHeader({ search , setSearch }) {
    return (
        <header>
            <SiteNav search={search} setSearch={setSearch} />
        </header>
    )
}