// Les 4 projets de la page Projets
const noms = ["enpracing", "devops", "pollymaze", "portfolio"];

// Pour chaque projet du tableau
for (const nom of noms) {
  // Je récupère le bouton Détails, la petite page et le bouton Fermer
  const bouton = document.querySelector("#bouton-" + nom);
  const details = document.querySelector("#details-" + nom);
  const fermer = document.querySelector("#fermer-" + nom);

  // Sur Accueil et Contact, il n'y a pas de bouton Détails
  if (bouton === null) {
    console.log("Pas de bouton Détails sur cette page");
  } else {
    // Ouvrir la petite page de détails
    function ouvrir() {
      details.classList.add("visible");
    }

    // Fermer la petite page de détails
    function fermerDetails() {
      details.classList.remove("visible");
    }

    // Quand on clique, on appelle la fonction
    bouton.addEventListener("click", ouvrir);
    fermer.addEventListener("click", fermerDetails);
  }
}