# Style guide

## Mise en page

Les maquettes ont été pensées pour ces deux largeurs de référence :

- Mobile : 375px
- Desktop : 1440px

> 💡 **Astuce** : ces deux largeurs sont des repères, pas les deux seules tailles à gérer. Ton CSS doit tenir sur toute la plage entre les deux (jusqu'à 320px sur mobile), pas seulement pile à 375px ou 1440px. Redimensionne ta fenêtre de navigateur en continu pendant que tu codes pour repérer où ça casse.

## Couleurs

- Blanc (carte) : `hsl(0, 0%, 100%)`
- Violet 100 (fond de page) : `hsl(275, 100%, 97%)`
- Violet 600 (texte des réponses) : `hsl(292, 16%, 49%)`
- Violet 950 (fond du bandeau du haut, texte des questions) : `hsl(292, 42%, 14%)`

Le bandeau violet foncé en haut de page utilise une image de fond décorative
(`images/background-pattern-desktop.svg` et `background-pattern-mobile.svg`, fournies), pas une
couleur unie : regarde les deux fichiers SVG dans un navigateur si tu veux voir le motif en détail.

## Typographie

- Taille de police du corps de texte : 16px
- Famille de police : [Work Sans](https://fonts.google.com/specimen/Work+Sans)
- Graisses utilisées : 400 (texte courant), 600 (questions), 700 (titre "FAQ")

> 💡 Exactement comme tu as choisi la tienne en semaine 6 : importe-la via une balise `<link>` dans le `<head>`, avec les trois graisses (`wght@400;600;700`).

## Icônes fournies

- `icon-plus.svg` / `icon-minus.svg` : à côté de chaque question, plus quand la réponse est
  cachée, minus quand elle est affichée (à basculer en JavaScript selon l'état).
- `icon-star.svg` : la petite étoile à côté du titre "FAQ".
