// =============================================================
//              Graphique 3 : infobulle
// =============================================================

// attend que la page soit entièrement chargée avant de lancer le code
document.addEventListener("DOMContentLoaded", function() {

  // récupère l'infobulle dans la page
  var infobulle = document.querySelector(".infobulle");

  // récupère toutes les barres du graphique 3
  var barresFemmes = document.querySelectorAll("#graphique-femmes .barre");

  // parcourt chaque barre du graphique
  barresFemmes.forEach(function(barre) {

    // écoute quand la souris bouge sur la barre
    barre.addEventListener("mousemove", function(event) {
      // remplit l'infobulle avec la décennie, le carré de couleur, la catégorie et la valeur
      infobulle.innerHTML = '<strong>' + barre.dataset["decennie"] + '</strong><br>' +
        '<span style="display:inline-block; width:12px; height:12px; border-radius:3px; background-color:' + barre.dataset["couleur"] + ';"></span> ' +
        barre.dataset["categorie"] + ' : ' + barre.dataset["valeur"];
      // affiche l'infobulle
      infobulle.style.display = "block";
      // place l'infobulle à droite de la souris
      infobulle.style.left = (event.clientX + 15) + "px";
      // place l'infobulle en dessous de la souris
      infobulle.style.top = (event.clientY + 15) + "px";
    });

    // écoute quand la souris quitte la barre
    barre.addEventListener("mouseout", function() {
      // cache l'infobulle
      infobulle.style.display = "none";
    });
  });
});