document.addEventListener("DOMContentLoaded", function () {
    let genres = ["action", "histoire", "comedie", "romance", "drame"];
    let infobulle = document.querySelector("#infobulle");
    let titre = document.querySelector("#infobulle-titre");
    let pastille = document.querySelector("#infobulle-pastille");
    let texte = document.querySelector("#infobulle-texte");

    function basculerGenre(genre) {
        let serie = document.querySelector(".serie-" + genre);
        let barre = document.querySelector(".barre-" + genre);

        if (serie.classList.contains("cache")) {
            serie.classList.remove("cache");
            barre.classList.add("cache");
        } else {
            serie.classList.add("cache");
            barre.classList.remove("cache");
        }
    }

    function activerLegende(genre) {
        let elements = document.querySelectorAll(".legende-" + genre);
        elements.forEach(function (element) {
            element.addEventListener("click", function () {
                basculerGenre(genre);
            });
        });
    }

    genres.forEach(function (genre) {
        activerLegende(genre);
    });

    let points = document.querySelectorAll(".point");

    points.forEach(function (point) {
        point.addEventListener("mouseenter", function () {
            titre.innerHTML = point.dataset["decennie"];
            pastille.style.backgroundColor = point.getAttribute("fill");
            texte.innerHTML = point.dataset["genre"] + " : " + point.dataset["valeur"];
            infobulle.classList.remove("cache");
        });

        point.addEventListener("mousemove", function (event) {
            infobulle.style.left = (event.pageX + 15) + "px";
            infobulle.style.top = (event.pageY + 15) + "px";
        });

        point.addEventListener("mouseleave", function () {
            infobulle.classList.add("cache");
        });
    });
});
