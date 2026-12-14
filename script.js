// =============================================================
//                  Chargement de la page
// =============================================================

// écoute le document pour savoir quand est chargée la page
document.addEventListener("DOMContentLoaded", function () {
    // lance la fonction du menu burger
    prepareMenuBurger();
    // si la page contient le carrousel "carrousel-retenir"
    if (document.querySelector("#carrousel-retenir") != null) {
        // prépare le carrousel "À retenir" (il n'a pas de fiche, donc on met null)
        prepareCarrousel("#carrousel-retenir", "#fleche-precedent", "#fleche-suivant", "#compteur-retenir", null);
    }
    // si la page contient la carte "zone-carte"
    if (document.querySelector("#zone-carte") != null) {
        // prépare la carte pour ordinateur
        prepareCarte();
        // crée une variable "fiche" qui récupère la zone de la fiche mobile
        let fiche = document.querySelector("#fiche-continent");
        // copie dans la fiche le contenu de la première popup (Amérique du Nord)
        fiche.innerHTML = document.querySelector("#popup-amerique-nord").innerHTML;
        // prépare le carrousel des continents
        prepareCarrousel("#carrousel-continents", "#continent-precedent", "#continent-suivant", "#compteur-continents", fiche);
    }
    // si la page contient le graphique des femmes
    if (document.querySelector("#graphique-femmes") != null) {
        // prépare l'infobulle du graphique des femmes (on donne les barres à surveiller)
        prepareInfobulle("#graphique-femmes .barre-graphique");
    }

    // =============================================================
    //              Graphique des genres : infobulle
    // =============================================================

    // si la page contient le graphique des genres
    if (document.querySelector("#graphique-genres") != null) {
        // prépare l'infobulle du graphique des genres (on donne les zones à surveiller)
        prepareInfobulle("#graphique-genres .barre-graphique");
    }
});

// =============================================================
//                  Carrousels
// =============================================================

// crée la fonction "prepareCarrousel" qui sert aux deux carrousels
function prepareCarrousel(nomCarrousel, nomPrecedent, nomSuivant, nomCompteur, fiche) {
    // récupère le carrousel
    let carrousel = document.querySelector(nomCarrousel);
    // récupère toutes les diapos de ce carrousel
    let diapos = document.querySelectorAll(nomCarrousel + " .diapo-retenir");
    // récupère le compteur
    let compteur = document.querySelector(nomCompteur);
    // récupère toutes les popups de la carte (pour remplir la fiche)
    let popups = document.querySelectorAll(".popup-carte");
    // crée une variable "numero" qui retient la diapo affichée (0 = la première)
    let numero = 0;

    // écoute le clic sur la flèche de gauche
    document.querySelector(nomPrecedent).addEventListener("click", function () {
        // si on n'est pas sur la première diapo
        if (numero > 0) {
            // fait défiler jusqu'à la diapo d'avant
            carrousel.scrollLeft = diapos[numero - 1].offsetLeft;
        }
    });

    // écoute le clic sur la flèche de droite
    document.querySelector(nomSuivant).addEventListener("click", function () {
        // si on n'est pas sur la dernière diapo
        if (numero < diapos.length - 1) {
            // fait défiler jusqu'à la diapo d'après
            carrousel.scrollLeft = diapos[numero + 1].offsetLeft;
        }
    });

    // écoute le défilement du carrousel (doigt ou flèches)
    carrousel.addEventListener("scroll", function () {
        // mesure la largeur d'une diapo grâce à la position de la deuxième
        let largeur = diapos[1].offsetLeft;
        // calcule la diapo la plus visible (on ajoute une demi largeur puis on arrondit en dessous)
        let nouveauNumero = Math.floor((carrousel.scrollLeft + largeur / 2) / largeur);
        // si la diapo affichée a changé
        if (nouveauNumero != numero) {
            // retient le nouveau numéro
            numero = nouveauNumero;
            // écrit le compteur (numero + 1 car on compte à partir de 0)
            compteur.innerHTML = "0" + (numero + 1) + " / 0" + diapos.length;
            // si ce carrousel a une fiche
            if (fiche != null) {
                // copie dans la fiche le contenu de la popup du même continent
                fiche.innerHTML = popups[numero].innerHTML;
            }
        }
    });
}

// =============================================================
//                  Carte interactive
// =============================================================

// crée la fonction "prepareCarte" qui gère les continents, le pin et les popups
function prepareCarte() {
    // récupère tous les continents cliquables
    let continents = document.querySelectorAll(".continent");
    // récupère tous les boutons pour fermer
    let boutonsFermer = document.querySelectorAll(".popup-carte .fermer");

    // pour chaque continent
    continents.forEach(function (continent) {
        // écoute le clic sur ce continent
        continent.addEventListener("click", function () {
            // ferme la popup déjà ouverte
            fermePopup();
            // récupère la popup dont le nom est écrit dans data-popup
            let popup = document.querySelector("#" + continent.dataset["popup"]);
            // récupère le pin
            let marqueur = document.querySelector("#marqueur");
            // affiche la popup
            popup.classList.add("show");
            // place le pin en largeur grâce au data-x
            marqueur.style.left = popup.dataset["x"] + "%";
            // place le pin en hauteur grâce au data-y
            marqueur.style.top = popup.dataset["y"] + "%";
            // affiche le pin
            marqueur.classList.add("visible");
        });
    });

    // pour chaque bouton pour fermer
    boutonsFermer.forEach(function (bouton) {
        // écoute le clic et lance la fonction "fermePopup"
        bouton.addEventListener("click", fermePopup);
    });
}

// crée la fonction "fermePopup" qui cache la popup et le pin
function fermePopup() {
    // pour chaque popup
    document.querySelectorAll(".popup-carte").forEach(function (popup) {
        // enlève la classe "show" pour la cacher
        popup.classList.remove("show");
    });
    // cache le pin
    document.querySelector("#marqueur").classList.remove("visible");
}

// =============================================================
//              Graphiques 1 et 3 : infobulle
// =============================================================

// crée la fonction "prepareInfobulle" qui affiche et ferme l'infobulle des barres
// elle reçoit "nomBarres" : le sélecteur des barres ou des zones à surveiller
function prepareInfobulle(nomBarres) {
    // récupère l'infobulle
    let infobulle = document.querySelector("#infobulle");
    // récupère toutes les barres ou zones du graphique demandé
    let barres = document.querySelectorAll(nomBarres);
    // crée une variable "vientDOuvrir" qui retient si l'infobulle vient de s'ouvrir
    let vientDOuvrir = false;
    
    // pour chaque barre
    barres.forEach(function (barre) {
        // écoute l'entrée de la souris (ou le premier appui du doigt) sur la barre
        barre.addEventListener("mouseenter", function (event) {
            // affiche l'infobulle avec les infos de cette barre
            afficheInfobulle(barre, event, infobulle);
            // retient que l'infobulle vient de s'ouvrir
            vientDOuvrir = true;
        });

        // écoute le mouvement de la souris sur la barre
        barre.addEventListener("mousemove", function (event) {
            // si l'infobulle est affichée
            if (infobulle.classList.contains("visible")) {
                // la déplace avec la souris
                afficheInfobulle(barre, event, infobulle);
            }
        });

        // écoute la sortie de la souris
        barre.addEventListener("mouseleave", function () {
            // cache l'infobulle
            infobulle.classList.remove("visible");
        });

        // écoute le clic (ou l'appui du doigt) sur la barre
        barre.addEventListener("click", function (event) {
            // si l'infobulle vient de s'ouvrir avec ce même appui
            if (vientDOuvrir == true) {
                // ne la ferme pas, on remet juste le repère à faux
                vientDOuvrir = false;
                // sinon, si l'infobulle est affichée (deuxième appui sur la même barre)
            } else if (infobulle.classList.contains("visible")) {
                // cache l'infobulle
                infobulle.classList.remove("visible");
                // sinon (elle était cachée)
            } else {
                // la réaffiche
                afficheInfobulle(barre, event, infobulle);
            }
        });
    });

    // écoute le clic n'importe où dans la page
    document.addEventListener("click", function (event) {
        // si l'élément cliqué n'est pas une barre du graphique
        if (event.target.classList.contains("barre-graphique") == false) {
            // cache l'infobulle
            infobulle.classList.remove("visible");
        }
    });
}

// crée la fonction "afficheInfobulle" qui remplit, affiche et place l'infobulle
function afficheInfobulle(barre, event, infobulle) {
    // écrit la décennie, le carré de couleur, la catégorie et la valeur
    infobulle.innerHTML = "<strong>" + barre.dataset["decennie"] + "</strong><br>" +
        '<span class="carre ' + barre.dataset["classe"] + '"></span> ' +
        barre.dataset["categorie"] + " : " + barre.dataset["valeur"];
    // affiche l'infobulle (il faut qu'elle soit visible pour mesurer sa largeur)
    infobulle.classList.add("visible");
    // place l'infobulle à droite de la souris
    let gauche = event.clientX + 15;
    // si l'infobulle dépasse de l'écran à droite
    if (gauche + infobulle.offsetWidth > window.innerWidth) {
        // la place à gauche de la souris
        gauche = event.clientX - infobulle.offsetWidth - 15;
    }
    // applique la position en largeur
    infobulle.style.left = gauche + "px";
    // place l'infobulle en dessous de la souris
    infobulle.style.top = (event.clientY + 15) + "px";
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
