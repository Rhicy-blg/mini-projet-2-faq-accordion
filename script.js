const boutons = document.querySelectorAll(".faq--question");


boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const item = bouton.closest(".faq--item");
        item.classList.toggle("is-open");

        const estOuverte = item.classList.toggle("is-open");

        bouton.setAttribute("aria-expanded", estOuverte);
        icone.src = estOuverte
            ? "images/icon-minus.svg" : "images/icon-plus.svg";
    })
})