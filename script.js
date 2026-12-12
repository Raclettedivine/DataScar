// écoute le document pour savoir quand est chargée la page
document.addEventListener("DOMContentLoaded", function () {
    // lance la fonction du carrousel
    prepareCarrouselRetenir();
});

// Créer la fonction "prepareCarrouselRetenir"
function prepareCarrouselRetenir() {
    // Dans le document, trouve l'id "carrousel-retenir" (trouve la zone)
    let carrousel = document.querySelector("#carrousel-retenir");
    // Dans le document, trouve la class diapo-retenir dans l'id "carrousel-retenir" (trouve les textes)
    let diapos = document.querySelectorAll("#carrousel-retenir .diapo-retenir");
    // Dans le document, trouve l'id "fleche-precedent" (la gauche)
    let flechePrecedent = document.querySelector("#fleche-precedent");
    // Dans le document, trouve l'id "fleche-suivant" (la droite)
    let flecheSuivant = document.querySelector("#fleche-suivant");
    // Dans le document, trouve l'id "compteur-retenir" (trouve le compteur)
    let compteur = document.querySelector("#compteur-retenir");

    // écoute le clic sur la flèche de gauche
    flechePrecedent.addEventListener("click", function () {
        // affiche la première diapo (numéro 0)
        afficheDiapo(carrousel, diapos, 0);
    });

    // écoute le clic sur la flèche de droite
    flecheSuivant.addEventListener("click", function () {
        // affiche la deuxième diapo (numéro 1)
        afficheDiapo(carrousel, diapos, 1);
    });

    // écoute le défilement du carrousel
    carrousel.addEventListener("scroll", function () {
        // cherche quelle diapo est affichée en ce moment
        let numero = trouveNumeroDiapo(carrousel, diapos);
        // écrit le bon numéro dans le compteur (numero + 1 car on compte à partir de 0)
        compteur.innerHTML = "0" + (numero + 1) + " / 02";
    });
}

// fait défiler le carrousel jusqu'à la diapo demandée
function afficheDiapo(carrousel, diapos, numero) {
    // place le carrousel au début de la diapo choisie
    carrousel.scrollLeft = diapos[numero].offsetLeft;
}

// renvoie le numéro de la diapo visible
function trouveNumeroDiapo(carrousel, diapos) {
    // si on a défilé de plus de la moitié vers la deuxième diapo
    if (carrousel.scrollLeft >= diapos[1].offsetLeft / 2) {
        // renvoi 1 (ce qui passe a la deuxième diapo)
        return 1;
    // sinon
    } else {
        // renvoi 0 (ce qui reste a la pemiere diapo)
        return 0;
    }
}