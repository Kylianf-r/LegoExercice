const produits = [
    { id: 1, nom: "Carnet", prix: 8, categorie: "Papeterie" },
    { id: 2, nom: "Stylo", prix: 3, categorie: "Papeterie" },
    { id: 3, nom: "Gourde", prix: 18, categorie: "Accessoires" },
    { id: 4, nom: "Sac", prix: 25, categorie: "Accessoires" }
];


const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

function DarkMode() {
    var darkMode = document.body
    darkMode.classList.toggle('dark-mode');
}
