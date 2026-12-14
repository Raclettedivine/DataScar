// ============================================================
// INITIALISATION AU CHARGEMENT DU DOM
// ============================================================

// On attend que la page HTML soit chargée
document.addEventListener("DOMContentLoaded", function () {

  // ============================================================
  // SÉLECTION DES ÉLÉMENTS
  // ============================================================

  // On sélectionne la boîte de l'infobulle
  let infobulle = document.querySelector("#infobulleGraphique");

  // On sélectionne toutes les zones interactives
  let listeZones = document.querySelectorAll(".zone-segment");


  // ============================================================
  // INTERACTION AU SURVOL ET AU CLIC
  // ============================================================

  // On parcourt chaque zone interactive
  listeZones.forEach(function (zone) {

    // Au survol de la souris ou au clic sur mobile
    zone.addEventListener("mouseover", function () {
      // On met à jour le texte de la décennie
      document.querySelector("#infobulleDecennie").innerText = zone.dataset["decennie"];
      // On applique la couleur du genre au carré
      document.querySelector("#infobullePastille").style.backgroundColor = zone.dataset["couleur"];
      // On met à jour le nom du genre et sa valeur
      document.querySelector("#infobulleDetail").innerText = zone.dataset["genre"] + " : " + zone.dataset["valeur"];
      // On positionne l'infobulle au-dessus de la zone et on l'affiche
      infobulle.style.cssText = "left: " + zone.style.left + "; top: " + zone.style.top + ";";
      infobulle.classList.remove("d-none");
    });

    // Quand la souris quitte la zone, on cache l'infobulle
    zone.addEventListener("mouseout", function () {
      infobulle.classList.add("d-none");
    });

  });

});