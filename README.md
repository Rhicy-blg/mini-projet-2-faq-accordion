# Mini-projet : FAQ accordéon

Deuxième mini-projet bimensuel, même principe que le premier (le composant de notation) : un
vrai défi, avec une maquette à reproduire au pixel près, en parallèle de tes notes de cours
habituelles. Toujours pas question de remplacer ton portfolio (le fil rouge de toute la
formation), juste de pratiquer sur un terrain différent pendant que tu avances en JavaScript.

Même source que la dernière fois, [Frontend Mentor](https://www.frontendmentor.io) : ce dossier
est une version francisée de leur défi de niveau débutant (« Newbie »). Toutes les maquettes,
couleurs, polices et icônes de ce dossier viennent directement du vrai kit de démarrage fourni
par Frontend Mentor pour ce défi (seuls les textes des questions/réponses ont été traduits en
français). Le défi original est consultable ici si tu veux voir à quoi il ressemble sur leur
site : [frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz)

## Le défi

Construire une carte de FAQ (questions fréquentes) : une liste de questions qu'on peut déplier
une à une pour lire la réponse, comme sur beaucoup de pages d'aide ou de produit. Le visiteur
doit pouvoir :

- voir la mise en page adaptée à la taille de son écran (mobile et ordinateur, les deux
  maquettes sont fournies) ;
- voir un effet visuel sur chaque question au survol de la souris, et un effet visuel équivalent
  quand elle est atteinte au clavier (focus) ;
- cliquer sur une question pour afficher sa réponse, et re-cliquer pour la cacher ;
- naviguer entre les questions et les déplier/replier au clavier seul, sans la souris ;
- voir l'icône à côté de chaque question changer (plus ↔ moins) selon que la réponse est
  affichée ou non.

> 💡 **À propos du clavier seul :** ça a l'air d'une contrainte en plus, mais si tu utilises un
> vrai `<button>` pour chaque question (plutôt qu'un `<div>` avec un clic dessus), le navigateur
> gère tout seul le `Tab` pour passer d'une question à l'autre et la touche `Entrée` pour
> cliquer dessus. Rien à coder en plus pour ça : c'est une bonne raison de plus de toujours
> utiliser la balise HTML qui correspond réellement à ce que fait l'élément.

Toujours un projet plus court que ton portfolio : compte-le comme 4 à 6 heures de travail réel,
étalées sur les deux semaines.

## Deux semaines, deux usages du temps

**Semaine 12 (cette semaine) :** priorité aux notes de cours (les objets en JavaScript) et à ton
portfolio. Si tu as un peu de temps en fin de semaine, commence le HTML et le CSS de cette carte
FAQ : la structure, la mise en page, les couleurs, le survol. Tu peux laisser toutes les réponses
visibles pour l'instant, ou toutes cachées sans bouton qui fonctionne encore, peu importe :
l'objectif cette semaine est que ça ressemble à la maquette, pas encore qu'on puisse cliquer.

**Semaine 13 :** ajoute le clic qui affiche et cache chaque réponse, plus le changement d'icône
(plus ↔ moins). Tu reconnaîtras exactement le même mécanisme que ton menu mobile et que la carte
de notation (`classList.toggle`, `addEventListener`), appliqué à quatre questions au lieu d'un
seul bouton. C'est une bonne occasion de refaire ce geste-là tout seul, sur un cas neuf : si tu
bloques, reviens d'abord sur comment tu l'avais fait pour le menu mobile avant de redemander de
l'aide.

**Pour aller plus loin (facultatif) :** une fois les objets vus en cours, essaie de décrire
chaque question sous la forme d'un objet (`{ question: "...", reponse: "..." }`) dans un tableau,
et de générer les quatre blocs de la FAQ avec une boucle plutôt que de les écrire un par un dans
le HTML. Pas obligatoire pour valider le projet, mais ça fait le lien direct avec ce que tu
apprends cette semaine.

Rien d'obligatoire dans ce découpage : si tu avances plus vite, tant mieux. L'idée est de ne pas
sacrifier la régularité de tes notes de cours pour ce projet, ni l'inverse.

## Ce que tu as dans ce dossier

- `design/` : les maquettes à reproduire. `mobile-design.jpg` et `desktop-design.jpg` montrent
  l'état de départ (première question ouverte, les trois autres fermées, exactement comme sur
  la vraie maquette Frontend Mentor), `active-states.jpg` montre une question survolée/focus et
  une question dépliée.
- `images/` : les icônes plus/moins (`icon-plus.svg`, `icon-minus.svg`), l'étoile à côté du
  titre (`icon-star.svg`), le motif de fond décoratif (`background-pattern-desktop.svg` et
  `background-pattern-mobile.svg`), et un favicon.
- `style-guide.md` : les couleurs exactes (en HSL), la police, les tailles.
- `index.html`, `style.css`, `script.js` : ton point de départ, volontairement vide. À toi de
  construire, comme pour ton portfolio.

## Comment je vais le relire

Comme pour le projet précédent : une revue de code à chaque envoi, avec des captures d'écran et
des comparaisons directes à la maquette. Les mêmes réflexes s'appliquent à l'identique : mesurer
plutôt que deviner, vérifier plusieurs largeurs d'écran, un nom de classe pour un seul rôle.
