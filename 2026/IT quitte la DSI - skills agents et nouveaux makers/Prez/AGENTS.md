# AGENTS.md : présentation PPFS 2026

## Périmètre de travail

Ce fichier s'applique uniquement au projet de présentation du PPFS 2026.

- La racine du projet est le répertoire qui contient ce fichier AGENTS.md.
- Travailler uniquement dans ce répertoire et ses sous-répertoires.
- Ne jamais modifier, déplacer ou supprimer un fichier situé en dehors de ce répertoire sans demande explicite.
- Les projets des autres années (PPFS 2022, 2023, 2024, etc.) sont hors périmètre : ne pas lire, utiliser ou copier leurs fichiers.
- **Seule exception** : les trois images des anciennes présentations listées dans la section « Les cadres » peuvent être copiées (lecture seule à la source) dans `assets/images/cadres/`. Aucun autre fichier des autres années ne doit être utilisé.
- Si une image attendue est introuvable, ne pas chercher ailleurs : le signaler et demander où elle se trouve.

## Contexte

La présentation est une session du **Power Platform French Summit (PPFS) 2026**.

Speakers : **Pierre Bourdial** et **Nicolas Kirrmann** (Microsoft).

Titre de la session : **L'IT quitte la DSI.** Voir aussi l'image du 4e cadre (`assets/images/cadres/PPFS2026-l-it-quitte-la-dsi.png`).

La présentation s'ouvre hors ligne depuis `index.html`. Cette page contient l'ouverture et l'atelier, pilote l'avatar et affiche les six slides HTML locales.

## Éléments existants à préserver

L'ouverture animée, l'entrée dans l'atelier, le plongeon dans le quatrième cadre et les transitions entre slides sont en place. `index.html` contient les scènes, `assets/css/main.css` leurs styles, et `assets/js/session-carousel.js` pilote l'avatar et la navigation.

Avant toute modification :

1. Analyser l'implémentation existante.
2. Identifier les éléments et animations qui fonctionnent déjà.
3. Préserver le comportement visuel et les animations existantes.
4. Étendre l'implémentation actuelle plutôt que de la reconstruire.

Ne jamais remplacer ou réécrire une animation existante et fonctionnelle sans demande explicite.

Les éléments marqués **[EXISTE]** dans le déroulé ci-dessous sont implémentés et doivent être préservés. Les éléments marqués **[À FAIRE]** restent à réaliser, uniquement sur demande explicite.

## Déroulé de la présentation

Le carrousel d'ouverture défile automatiquement. Les autres étapes avancent au clavier ou à la télécommande, ou par clic lorsqu'un bouton est indiqué.

Pendant la marche du carrousel, l’avatar peut s’arrêter brièvement à un point aléatoire, saluer le public, puis reprendre au même endroit. Le salut ne se déclenche ni pendant la traction ni en mode mouvement réduit.

| #    | Étape                                                        | Statut                                                       |
| ---- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 1    | Carrousel d'ouverture animé par l'avatar : titre et intervenants, remerciements aux sponsors, puis self check-in (QR code de l'Amphi C001). | [EXISTE] |
| 2    | Au clic sur « Démarrer la session », ou avec Flèche droite, PageDown ou Espace : zoom sur l'avatar, qui franchit la porte de l'atelier. | [EXISTE] |
| 3    | Dans l'atelier, l'avatar part du milieu, suit l'allée au sol à gauche de l'établi, puis passe derrière et s'y accoude l'air pensif. | [EXISTE] |
| 4    | Quatre cadres affichent les visuels des sessions derrière l'avatar (voir « Les cadres »). | [EXISTE] |
| 5    | Flèche droite, PageDown, Espace ou clic sur le 4e cadre : l'avatar plonge dans le cadre 2026, puis la slide 1 s'affiche. | [EXISTE] |
| 6    | Slides 1 à 6 : l'avatar réalise une figure entre deux slides, puis se replace de dos au premier plan. | [EXISTE] |

## Les cadres

Les images sont stockées dans `assets/images/cadres/`.

| Cadre | Contenu                                                      | Fichier                                                    |
| ----- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| 1     | Session PPFS 2022 : Gouverner la gouvernance Power Platform  | `PPFS2022-Gouverner_la_gouvernance_Power_Platform.jpeg`    |
| 2     | Session PPFS 2023 : Débloquez le potentiel de la Power Platform | `PPFS2023-Débloquez_le_potentiel_de_la_Power_Platform.jpg` |
| 3     | Session PPFS 2024 : AI vs LowCode                            | `PPFS2024-AI_vs_LowCode.PNG`                               |
| 4     | Session PPFS 2026 (session actuelle)                         | `PPFS2026-l-it-quitte-la-dsi.png`                          |

Les trois premiers cadres rappellent les sessions déjà présentées lors des précédents PPFS et ne sont pas interactifs. Le 4e cadre est la porte d'entrée vers les slides. Les quatre affiches restent entières et proportionnées, avec un cadre en bois visible et une fine marge intérieure.

Attention à la casse et aux accents des noms de fichiers (`.jpeg`, `.jpg`, `.PNG`, « Débloquez ») : ils doivent correspondre exactement aux références dans le code. Si un renommage est nécessaire, mettre à jour toutes les références.

## Slides intégrées et contenu à compléter

Fil rouge : la métaphore de Noël.

| Slide | Titre | Accroche en place | Reste à préciser |
| --- | --- | --- | --- |
| 1 | Les Maker font leur liste au Père Noël. | Une plume écrit dix souhaits sur un parchemin, puis trois radars se succèdent : Excel, Low code et IA. | Aucun texte provisoire. |
| 2 | Livraison de cadeaux du Père Noël | Quatre zooms successifs révèlent les avantages et les limites sur un parchemin, puis une conclusion s’affiche. | Aucun texte provisoire. |
| 3 | Mais tous les cadeaux ne sont pas parfaits | Quatre zooms révèlent les difficultés de collaboration, de maîtrise, de management et de financement de l’IA, puis une conclusion s’affiche. | Aucun texte provisoire. |
| 4 | Gouverner c’est aider à utiliser | Quatre cadeaux illustrent la vision plateforme, la formation et l’accompagnement, le coût des usages et le BYO-AI. | Aucun texte provisoire. |
| 5 | Le Père Noël n’existe pas | Cinq phrases sur la gouvernance montent au centre, restent lisibles, puis leurs lettres se dispersent en feu d’artifice. | Aucun texte provisoire. |
| 6 | Aucun titre affiché | Logo PPFS centré en haut et message de remerciement invitant à donner un retour sur la session. | Aucun texte provisoire. |

Le contenu sera affiné au fur et à mesure : ne pas inventer de contenu au-delà de ces idées sans demande explicite. Utiliser des textes provisoires clairement identifiables (ex. `[À compléter]`).

## Direction artistique

- Reprendre la DA du Power Platform French Summit : https://www.powerplatformfrenchsummit.com/
- Le site sert uniquement de référence visuelle. La présentation ne doit jamais le charger ni en dépendre.
- Centraliser les couleurs, polices et tailles dans des variables CSS, dans `assets/css/theme.css`.
- Les slides et `index.html` utilisent ces variables : ne pas recopier les valeurs en dur dans chaque fichier.
- Pour les titres qui alternent les deux styles, appliquer `.gt` du thème PPFS au texte principal et `.noel-texte` de `assets/css/noel.css` à la mention de Noël.

## Architecture

La présentation doit rester simple, modulaire et facilement modifiable.

### Arborescence actuelle

```
/
├── AGENTS.md
├── index.html              point d'entrée
├── slides/
│   ├── slide-01.html
│   └── ...                jusqu'à slide-06.html
└── assets/
    ├── css/
    │   ├── theme.css       variables de la DA (couleurs, polices)
    │   ├── main.css        styles de index.html
    │   ├── slide.css       styles communs aux slides
    │   └── noel.css        accent de Noël réutilisable
    ├── js/
    │   ├── lobby-effects.js     effets de l'ouverture et du fond des slides 1 à 6
    │   ├── slide-wishlist.js   écriture animée de la liste de Noël
    │   ├── slide-gifts.js      zooms et parchemins des quatre cadeaux
    │   ├── slide-fireworks.js  apparition et dispersion des phrases
    │   └── session-carousel.js  navigation et animations de l'avatar
    └── images/
        ├── cadres/         images des 4 cadres
        ├── ppfs-logo.svg   symbole PPFS partagé par l'ouverture et la conclusion
        └── ...             atelier et autres visuels locaux
```

### index.html

Point d'entrée de la présentation. Il gère :

- la scène d'introduction et les slides d'ouverture ;
- l'avatar ;
- l'atelier et les quatre cadres ;
- les animations principales et les transitions vers les slides ;
- la navigation entre toutes les étapes.

### Slides

- Une slide = un fichier HTML dans `slides/`, nommé `slide-XX.html` (numérotation sur deux chiffres).
- Chaque slide contient principalement son propre contenu et peut être modifiée sans toucher à `index.html`.
- Chaque slide référence les styles communs (`theme.css`, `slide.css`) et peut s'ouvrir seule dans un navigateur.
- `index.html` affiche les slides dans des iframes locales. Entre deux slides, l'iframe de destination est chargée avant le début de la transition ; l'ancienne reste en place jusqu'à la fin et peut être restaurée si la transition est annulée. Ne pas utiliser `fetch()` ou `XMLHttpRequest` pour charger les slides depuis `file://`.
- L'ordre, les chemins et les titres de navigation des slides sont définis dans `presentationSlides`, dans `assets/js/session-carousel.js`.

### Ressources

- Séparer les ressources du contenu (images, styles, scripts, polices, médias), dans les sous-répertoires ci-dessus.
- Ne jamais dupliquer une même ressource dans plusieurs slides : la référencer depuis `assets/`.
- Utiliser uniquement des chemins relatifs.

## Fonctionnement hors ligne

La présentation doit fonctionner entièrement hors ligne, en ouvrant simplement `index.html` dans un navigateur (double-clic, protocole `file://`), sans serveur local.

- Aucune ressource chargée depuis Internet : pas de CDN, pas de Google Fonts, pas d'images ou de scripts distants.
- Les images et scripts de la présentation sont stockés dans `assets/`. Les polices système ne nécessitent aucun téléchargement ; toute police ou bibliothèque ajoutée doit être locale.
- Avant de considérer une modification comme terminée, rechercher toute URL en `http://` ou `https://`. Seuls les liens informatifs et les identifiants d'espace de noms (par exemple `http://www.w3.org/2000/svg`, qui ne déclenche pas de requête) sont tolérés.
- Pour présenter hors ligne, ouvrir `index.html` directement dans le navigateur en conservant les dossiers `assets/` et `slides/` à côté.

## Navigation et interactions

La présentation doit être pilotable au clavier, à la souris et avec une télécommande de présentation.

### Clavier

| Touche | Action |
|--------|--------|
| Flèche droite, Page suivante (PageDown), Espace | Ouvrir l'atelier depuis l'accueil, ouvrir la slide 1 depuis l'atelier, puis avancer d'une slide. |
| Flèche gauche, Page précédente (PageUp) | Revenir à la slide ou à l'écran précédent, ou annuler la transition vers l'avant. |

- Les télécommandes de présentation envoient généralement PageDown et PageUp : ces touches doivent fonctionner comme les flèches.
- Sur la slide 1, le premier clic ou la première touche d'avance déroule le parchemin, puis la plume écrit la liste. Une fois la plume arrêtée, chaque clic ou touche d'avance ajoute un radar sans retirer les précédents : Excel, Low code, puis IA. Le nouveau radar se trace avant l'apparition de son titre et de son sous-titre, en blanc comme les libellés d'axes et les valeurs. Après IA, une touche d'avance passe à la slide 2. Le retour retire les radars dans l'ordre inverse jusqu'au parchemin, puis revient à l'atelier.
- Sur les slides 2 à 4, chaque touche d'avance zoome sur le cadeau suivant et dévoile son texte manuscrit. Après le quatrième cadeau, le plan d'ensemble revient avec la conclusion ; l'appui suivant passe à la slide suivante. Le retour remonte les étapes jusqu'au plan d'ensemble initial, puis revient à la slide précédente.
- Sur la slide 5, chaque phrase monte du bas en grossissant et reste affichée sur deux lignes. Au clic ou à la touche d’avance, ses lettres se dispersent tandis que la phrase suivante monte derrière elles. Le dernier feu d’artifice précède le passage à la slide 6. Le retour remonte les phrases jusqu’à l’image seule, puis revient à la slide 4. En mouvement réduit, les phrases se remplacent sans animation.
- Depuis l'atelier, le retour ramène à l'écran d'ouverture quitté. Dans le carrousel et sur les autres slides, il affiche l'écran précédent. Lorsque les pastilles du carrousel ont le focus, les flèches les pilotent directement. La dernière slide ne boucle pas vers la première.
- Pendant l'entrée dans l'atelier, la plongée dans le cadre ou une transition vers la slide suivante, le retour annule la transition et restaure l'écran de départ.
- Ces touches ne doivent jamais faire défiler la page (`preventDefault`).
- Une animation en cours ne doit pas être déclenchée deux fois par des appuis répétés.
- Le focus clavier doit rester sur `index.html`, même quand une slide est affichée dans une iframe.

### Souris

- Le bouton « Démarrer la session » ouvre l'atelier. Le clic sur le quatrième cadre ouvre la slide 1.

### Animations de transition

- **Entrée dans l’atelier** : l’avatar reste devant le montant de la porte durant la traversée, puis passe dans le décor de l’atelier une fois entièrement dans l’ouverture.
- **Atelier → slide 1** : l'avatar fléchit les genoux, bondit et plonge tête la première, bras tendus, dans le cadre 2026. Le cadre ondule à l'impact, puis l'avatar réapparaît de dos au premier plan de la slide 1.
- **Entre les slides** : dans les deux sens, la bibliothèque `slideTricks` tire une figure au hasard, sans rejouer la dernière figure terminée. L'avatar se replace de dos au premier plan à l'arrivée.
  - **Roue** : l'avatar sort et revient par la droite. La slide de destination glisse depuis la droite et l'ancienne sort par la gauche.
  - **Plongeon** : la slide de destination se dévoile en cercle, au point d'impact et au rythme de l'ondulation.
  - **Portail** : la slide de destination est visible en miniature dans une porte qui se dessine du bas vers le haut à côté de l'avatar. Il la franchit au moment du zoom, jusqu'à ce que la slide remplisse l'écran.
- **Dernière slide** : une fois la transition terminée, l’avatar se retourne vers le public et salue d’une main en continu. Le salut s’arrête en quittant la slide.
- **Mouvement réduit** : l'atelier et les slides s'ouvrent sans leurs animations de passage. Sur la dernière slide, l’avatar tient une pose fixe face au public, main levée.

## Méthode de développement

Travailler de manière progressive. Pour chaque demande :

1. Analyser l'implémentation existante avant de modifier le code.
2. Identifier ce qui fonctionne déjà.
3. Effectuer uniquement les modifications nécessaires à la demande.
4. Préserver les animations, styles et comportements existants.
5. Ne pas réaliser les autres éléments de la Todo s'ils ne sont pas explicitement demandés.
6. Privilégier des modifications simples et ciblées plutôt qu'une réécriture globale.
7. En cas d'ambiguïté, poser la question plutôt que de deviner.

## Vérifications avant de terminer

Une modification n'est terminée que si :

- [ ] les animations existantes fonctionnent toujours comme avant ;
- [ ] la navigation fonctionne à la souris et au clavier (flèches, PageDown/PageUp), dans les deux sens lorsque c'est prévu ;
- [ ] les touches ne font pas défiler la page ;
- [ ] les transitions révèlent la bonne slide dans les deux sens, et le mode mouvement réduit les désactive ;
- [ ] `index.html` fonctionne ouvert directement depuis le disque, sans connexion Internet ;
- [ ] aucune ressource distante n'est chargée ;
- [ ] la console du navigateur ne montre aucune erreur (fichier introuvable, script en erreur) ;
- [ ] un court résumé des fichiers modifiés est fourni.

## Todo

À réaliser une par une, uniquement sur demande explicite.

1. **[FAIT]** Rendre l'ouverture et l'atelier existants autonomes hors ligne : les fichiers nécessaires sont locaux et l'export Squarespace et ses scripts de suivi ne sont plus chargés.
2. **[FAIT]** Préparer les six pages autonomes `slides/slide-01.html` à `slides/slide-06.html` et `assets/css/slide.css` pour les styles communs.
3. **[FAIT]** Afficher les quatre visuels locaux sans recadrage ni déformation, avec un cadre en bois apparent et une fine marge intérieure.
4. **[FAIT]** Déclencher l'entrée dans l'atelier avec Flèche droite, PageDown (télécommande) ou Espace, sans défilement ni relance de l'animation.
5. **[FAIT]** L'avatar prend son élan et plonge dans le 4e cadre, bras tendus comme à la piscine. Le cadre ondule à l'impact, puis la slide 1 s'affiche dans une iframe locale, avec l'avatar de dos au premier plan. En mode mouvement réduit, afficher la slide sans transition.
6. **[FAIT à l'étape 2]** Préparer le contenu de départ des six slides à partir des idées du guide. Les passages signalés par `[À compléter]` restent à affiner.
7. **[FAIT]** Raccorder les six slides, avec navigation dans les deux sens et acrobaties aléatoires de l'avatar entre les slides.
8. **[FAIT]** Remplacer les textes provisoires des six slides par le contenu final.