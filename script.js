const questions = [
    {question: "Qu'est-ce que Frontend Mentor, et en quoi ça peut m'aider ?", reponse: "Frontend Mentor propose des défis de code réalistes pour aider les développeurs à progresser en HTML, CSS et JavaScript. Les défis conviennent à tous les niveaux, et sont parfaits pour construire un portfolio."},
    {question: "Est-ce que Frontend Mentor est gratuit ?", reponse: " Oui, Frontend Mentor propose des défis gratuits et des défis premium, l'offre gratuit donnant déjà accès à toute une variété de projets adaptés à tous les niveaux."},
    {question: "Est-ce que je peux utiliser les projets Frontend Mentor dans mon Portfolio ?", reponse: "Oui, tu peux ajouter à ton portfolio les projets que tu as réalisés. C'est une bonne façon de montrer tes compétences."},
    {question: "Comment obtenir de l'aide si je suis bloqué sur un projet Frontend Mentor ?", reponse: "Tu peux demander de l'aide à la communauté Frontend Mentor, en décrivant précisément ce qui te bloque et en partageant ton code."},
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