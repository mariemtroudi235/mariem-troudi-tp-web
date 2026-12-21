// 1. Menu hamburger
const bouton = document.getElementById("btn-menu");
const navigation = document.getElementById("navigation");

bouton.addEventListener("click", function () {
  const ouvert = navigation.classList.toggle("ouvert");
  bouton.setAttribute("aria-expanded", ouvert);
});
// Le menu se ferme quand on clique sur un lien
navigation.addEventListener("click", function () {
  navigation.classList.remove("ouvert");
  bouton.setAttribute("aria-expanded", false);
});

// 2. Validation de la réservation
const formulaire = document.getElementById("formulaire");
const resultat = document.getElementById("resultat");

function afficher(message, type) {
  resultat.textContent = message;
  resultat.className = type;
}

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // la page ne se recharge pas

  const nom = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const personnes = Number(document.getElementById("personnes").value);

  const choix = new Date(date + "T00:00");
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);

  if (nom.length < 2) {
    afficher("Écrivez votre nom (2 lettres au minimum).", "erreur");
  } else if (date === "" || choix < aujourdhui) {
    afficher("Choisissez une date à partir d'aujourd'hui.", "erreur");
  } else if (choix.getDay() === 1) {
    afficher("Nous sommes fermés le lundi. Choisissez un autre jour.", "erreur");
  } else if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
    afficher("Indiquez un nombre de personnes entre 1 et 12.", "erreur");
  } else {
    afficher("Merci " + nom + " ! Demande validée pour " + personnes + " personne(s). (Démonstration : rien n'est envoyé.)", "succes");
    formulaire.reset();
  }
});
