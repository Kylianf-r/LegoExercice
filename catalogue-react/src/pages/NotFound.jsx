import SiteHeader from "../components/layout/SiteHeader.jsx";
import SiteFooter from "../components/layout/SiteFooter.jsx";

export default function NotFound() {
    return (
        <>
            <SiteHeader />
            <h1>ERROR 404</h1>
            <p className="prix">Page Not Found ...</p>
            <SiteFooter />
        </>
    )
}