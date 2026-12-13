// =============================================================
//                  Pin de la carte
// =============================================================
// crée une variable "marqueur" qui récupère l'image du pin
var marqueur = document.querySelector('#marqueur');

// écoute l'ouverture d'une popup (événement de Bootstrap)
document.addEventListener('show.bs.collapse', function(event) {
  // place le pin en largeur grâce au data-x de la popup ouverte
  marqueur.style.left = event.target.dataset['x'] + '%';
  // place le pin en hauteur grâce au data-y de la popup ouverte
  marqueur.style.top = event.target.dataset['y'] + '%';
  // affiche le pin
  marqueur.classList.add('visible');
});

// écoute la fermeture d'une popup (événement de Bootstrap)
document.addEventListener('hide.bs.collapse', function() {
  // cache le pin
  marqueur.classList.remove('visible');
});

// =============================================================
//                  Compteur et fiches mobile
// =============================================================
// crée une variable "compteur" qui récupère le texte 01/06
var compteur = document.querySelector('#compteur');
// crée une variable "fiches" qui récupère les 6 fiches de classement
var fiches = document.querySelectorAll('.fiche');

// écoute la fin du changement de slide (événement de Bootstrap)
document.querySelector('#carrousel-continents').addEventListener('slid.bs.carousel', function(event) {
  // crée une variable "numero" qui récupère la position de la slide affichée (0 pour la première)
  var numero = event.to;
  // écrit le compteur : un 0, le numéro de la slide, puis /06
  compteur.innerHTML = '0' + (numero + 1) + '/06';
  // pour chaque fiche de la page
  fiches.forEach(function(fiche) {
    // cache la fiche avec la classe "d-none"
    fiche.classList.add('d-none');
  });
  // affiche seulement la fiche du continent actif
  fiches[numero].classList.remove('d-none');
});
