// import { useState, useEffect } from "react";
//
// export default function useTheme() {
//     // Initialisation paresseuse : lecture du stockage au départ.
//     const [theme, setTheme] = useState(() => {
//         return localStorage.getItem("sparka-theme") === "dark"
//             ? "dark" : "light";
//     });
//
//     // L'effet synchronise le navigateur après chaque changement.
//     useEffect(() => {
//         document.documentElement.dataset.theme = theme;
//         localStorage.setItem("sparka-theme", theme);
//     }, [theme]);
//
//     function changerTheme() {
//         setTheme((ancien) => ancien === "dark" ? "light" : "dark");
//     }
//
//     // Le hook donne au composant ce dont il a besoin.
//     return { theme, changerTheme };
// }