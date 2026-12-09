import { useState } from 'react'
import HomePage from "./pages/HomePage.jsx";
import "./styles/style.css";
import InscriptionPage from "./pages/InscriptionPage.jsx";
import { Routes, Route } from "react-router";
import PanierPage from "./pages/PanierPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
    const [search, setSearch] = useState('');
    return (
        <Routes>
            <Route path="/" element={<HomePage search={search} setSearch={setSearch} />} />
            <Route path="/inscription" element={<InscriptionPage />} />
            <Route path="/panier" element={<PanierPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
  );
}

