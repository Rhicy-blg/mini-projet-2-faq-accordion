const questions = [
    {question: "Ta question 1", reponse: "Ta reponse 1"},
    {question: "Ta question 2", reponse: "Ta reponse 2"},
    {question: "Ta question 3", reponse: "Ta reponse 3"},
    {question: "Ta question 4", reponse: "Ta reponse 4"},
];

const liste = document.querySelector(".faq--list");
questions.forEach(function (donnee, index) {
    const estOuvertParDefaut = index === 0;
    const item = document.createElement("li");
    item.classList.add("faq--item");
    if (estOuvertParDefaut) {
        item.classList.add("is-open");
    }

    const titre = document.createElement("h2");

    const bouton = document.createElement("button");
    bouton.classList.add("faq--question");
    bouton.setAttribute("aria--expanded", estOuvertParDefaut);

    const texte = document.createElement("span");
    texte.textContent = donnee.question;

    const icone = document.createElement("img");
    icone.classList.add("faq--icon");
    icone.src = estOuvertParDefaut
        ? "images/icon-minus.svg"
        : "images/icon-plus.svg";
    icone.alt = ""

    const reponse = document.createElement("p");
    reponse.classList.add("faq--answer");
    reponse.textContent = donnee.reponse;

    bouton.append(texte, icone);
    titre.append(bouton);
    item.append(titre, reponse);
    liste.append(item);
});

const boutons = document.querySelectorAll(".faq--question");

boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const item = bouton.closest(".faq--item");
        const estOuverte = item.classList.toggle("is-open");

        bouton.setAttribute("aria-expanded", estOuverte);
        const icone = bouton.querySelector(".faq--icon");
        icone.src = estOuverte
            ? "images/icon-minus.svg" : "images/icon-plus.svg";
    });
});