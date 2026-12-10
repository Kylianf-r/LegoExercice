import { useState } from 'react'
import HomePage from "./pages/HomePage.jsx";
import "./styles/style.css";
import InscriptionPage from "./pages/InscriptionPage.jsx";
import { Routes, Route } from "react-router";
import PanierPage from "./pages/PanierPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProfilSelect from "./components/ProfilSelect.jsx";
import NoelPage from "./pages/NoelPage.jsx";
import AidePage from "./pages/AidePage.jsx";
import BoutiquePage from "./pages/BoutiquePage.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";


export default function App() {
    const [search, setSearch] = useState('');
    const [profilActif, setProfilActif] = useState("visiteur");
    const choix = [
        { id: "user", libelle: "Espace utilisateur" },
        { id: "admin", libelle: "Espace administrateur" },
    ];
    return (
        <>
            <ProfilSelect
                choix={choix}
                valeur={profilActif}
                onChoixChange={setProfilActif}
            />
            <SiteHeader search={search} setSearch={setSearch} />
            <Routes>
                <Route path="/" element={<HomePage search={search} setSearch={setSearch} />} />
                <Route path="/boutique" element={<BoutiquePage profilActif={profilActif}/>} />
                <Route path="/aide" element={<AidePage profilActif={profilActif}/>} />
                <Route path="/noel" element={<NoelPage profilActif={profilActif}/>} />
                <Route path="/inscription" element={<InscriptionPage profilActif={profilActif} />} />
                <Route path="/panier" element={<PanierPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <SiteFooter />
        </>
  );
}

