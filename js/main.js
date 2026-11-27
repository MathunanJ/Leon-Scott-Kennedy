const liste = document.querySelector("#programme");
const boutons = document.querySelectorAll("#filtres button");
const recherche = document.querySelector("#recherche");
const tri = document.querySelector("#tri");
const compteur = document.querySelector("#compteur");

let jourActif = "tout";

function afficher() {
    const mot = recherche.value.toLowerCase();

    // filtre : jour + recherche dans le titre
    const evenements = programme.filter((e) =>
        (jourActif === "tout" || e.jour === jourActif) &&
        e.titre.toLowerCase().includes(mot)
    );

    // tri
    if (tri.value === "nom") evenements.sort((a, b) => a.titre.localeCompare(b.titre));
    if (tri.value === "heure") evenements.sort((a, b) => a.debut.localeCompare(b.debut));
    if (tri.value === "duree") evenements.sort((a, b) => a.duree - b.duree);

    compteur.textContent = evenements.length + " événement(s)";

    liste.innerHTML = evenements.length
        ? evenements.map((e) => e.carte()).join("")
        : `<li class="vide">Aucun événement trouvé.</li>`;
}

boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        jourActif = bouton.dataset.jour;
        boutons.forEach((b) => b.setAttribute("aria-pressed", b === bouton));
        afficher();
    });
});

recherche.addEventListener("input", afficher);
tri.addEventListener("change", afficher);

afficher();