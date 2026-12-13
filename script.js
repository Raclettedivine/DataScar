// =============================================================
//                  Chargement de la page
// =============================================================

// écoute le document pour savoir quand est chargée la page
document.addEventListener("DOMContentLoaded", function () {
    // lance la fonction du menu burger
    prepareMenuBurger();
    // si la page contient le carrousel "carrousel-retenir"
    if (document.querySelector("#carrousel-retenir") != null) {
        // lance la fonction du carrousel
        prepareCarrouselRetenir();
    }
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

// =============================================================
//                        Menu burger
// =============================================================

// crée la fonction "prepareMenuBurger" qui prépare le bouton, le fond grisé et les liens du menu
function prepareMenuBurger() {
    // crée une variable "boutonMenu" qui récupère le bouton burger dans la classe "bouton-menu"
    let boutonMenu = document.querySelector(".bouton-menu");
    // crée une variable "menuPrincipal" qui récupère le menu dans l'id "menuPrincipal"
    let menuPrincipal = document.querySelector("#menuPrincipal");
    // crée une variable "voile" qui récupère le fond grisé dans l'id "voile-menu"
    let voile = document.querySelector("#voile-menu");
    // crée une variable "liensMenu" qui récupère tous les liens de la classe "lien-menu"
    let liensMenu = document.querySelectorAll(".lien-menu");

    // écoute le clic sur le bouton burger
    boutonMenu.addEventListener("click", function () {
        // si le menu a la classe "show" (il est ouvert)
        if (menuPrincipal.classList.contains("show")) {
            // ferme le menu
            fermeMenu(boutonMenu, menuPrincipal);
            // sinon (il est fermé)
        } else {
            // ouvre le menu
            ouvreMenu(boutonMenu, menuPrincipal);
        }
    });

    // écoute le clic sur le fond grisé
    voile.addEventListener("click", function () {
        // ferme le menu
        fermeMenu(boutonMenu, menuPrincipal);
    });

    // pour chaque lien du menu
    liensMenu.forEach(function (lien) {
        // écoute le clic sur ce lien
        lien.addEventListener("click", function () {
            // ferme le menu
            fermeMenu(boutonMenu, menuPrincipal);
        });
    });
}

// crée la fonction "ouvreMenu" qui ouvre le menu, passe le burger en croix et bloque le scroll
function ouvreMenu(boutonMenu, menuPrincipal) {
    // ajoute la classe "show" au menu pour l'afficher
    menuPrincipal.classList.add("show");
    // ajoute la classe "ouvert" au bouton pour transformer les 3 barres en croix
    boutonMenu.classList.add("ouvert");
    // écrit "true" dans aria-expanded pour dire que le menu est ouvert
    boutonMenu.setAttribute("aria-expanded", "true");
    // change le texte du bouton pour les lecteurs d'écran
    boutonMenu.setAttribute("aria-label", "Fermer le menu");
    // ajoute la classe "menu-ouvert" au body pour afficher le fond grisé et bloquer le scroll
    document.body.classList.add("menu-ouvert");
}

// crée la fonction "fermeMenu" qui ferme le menu, remet le burger et débloque le scroll
function fermeMenu(boutonMenu, menuPrincipal) {
    // enlève la classe "show" au menu pour le cacher
    menuPrincipal.classList.remove("show");
    // enlève la classe "ouvert" au bouton pour remettre les 3 barres
    boutonMenu.classList.remove("ouvert");
    // écrit "false" dans aria-expanded pour dire que le menu est fermé
    boutonMenu.setAttribute("aria-expanded", "false");
    // remet le texte du bouton pour les lecteurs d'écran
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    // enlève la classe "menu-ouvert" au body pour cacher le fond grisé et réactiver le scroll
    document.body.classList.remove("menu-ouvert");
}