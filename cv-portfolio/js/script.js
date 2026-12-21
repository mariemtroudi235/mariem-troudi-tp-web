// ===== 1. Mode sombre / clair =====
const btnTheme = document.getElementById("btn-theme");

function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  btnTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}
// On relit le choix enregistré dans le navigateur
appliquerTheme(localStorage.getItem("theme") === "sombre");

btnTheme.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

// ===== 2. Menu hamburger =====
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
  const ouvert = menu.classList.toggle("ouvert");
  btnMenu.setAttribute("aria-expanded", ouvert);
});
// Fermer le menu après un clic sur un lien
menu.addEventListener("click", function () {
  menu.classList.remove("ouvert");
  btnMenu.setAttribute("aria-expanded", false);
});

// ===== 3. Retour en haut =====
const btnHaut = document.getElementById("btn-haut");
window.addEventListener("scroll", function () {
  btnHaut.classList.toggle("visible", window.scrollY > 400);
});
btnHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 4. Filtre des projets =====
const filtres = document.querySelectorAll(".filtre");
const projets = document.querySelectorAll(".projet");

filtres.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    filtres.forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    const choix = bouton.dataset.filtre;
    projets.forEach(function (projet) {
      const visible = choix === "tous" || projet.dataset.categorie === choix;
      projet.classList.toggle("cache", !visible);
    });
  });
});

// ===== 5. Texte animé (effet machine à écrire) =====
const texte = document.getElementById("texte-anime");
const mot = texte.textContent;
let position = 0;
texte.textContent = "";

function ecrire() {
  if (position < mot.length) {
    texte.textContent += mot[position];
    position++;
    setTimeout(ecrire, 90);
  }
}
ecrire();

// ===== 6. Validation du formulaire =====
const formulaire = document.getElementById("formulaire");

// Affiche un message si la condition est fausse
function verifier(id, condition, message) {
  document.getElementById("erreur-" + id).textContent = condition ? "" : message;
  return condition;
}

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // empêche le rechargement de la page

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nomOk = verifier("nom", nom.length >= 2, "Écrivez au moins 2 caractères.");
  const emailOk = verifier("email", formatEmail.test(email), "Écrivez un email valide, ex. nom@domaine.com.");
  const messageOk = verifier("message", message.length >= 10, "Écrivez au moins 10 caractères.");
  const confirmation = document.getElementById("confirmation");
  confirmation.textContent = "";

  if (nomOk && emailOk && messageOk) {
    // L'adresse est lue depuis le lien "Email" : à modifier une seule fois dans le HTML
    const adresse = document.querySelector('.liens a[href^="mailto:"]').getAttribute("href");
    const corps = message + "\n\n" + nom + " (" + email + ")";
    window.location.href = adresse + "?subject=" + encodeURIComponent("Contact portfolio") + "&body=" + encodeURIComponent(corps);
    confirmation.textContent = "Votre messagerie va s'ouvrir. Cliquez sur Envoyer pour terminer.";
  }
});
