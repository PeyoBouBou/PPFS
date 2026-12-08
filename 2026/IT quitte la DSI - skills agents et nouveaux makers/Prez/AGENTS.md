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

La présentation s'ouvre hors ligne depuis `index.html`. Cette page contient l'ouverture et l'atelier, pilote l'avatar et affiche les slides HTML locales.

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
| 4    | Quatre cadres derrière l'avatar (voir « Les cadres ») : un clic sur le diplôme Excel ou sur la certification Power Platform affiche ou masque son radar. | [EXISTE] |
| 5    | Flèche droite, PageDown, Espace ou clic sur le 4e cadre : l'atelier passe en mode Noël (sapin, guirlandes, guirlande lumineuse, bonnet de l'avatar) et une bulle de pensée affiche la liste au Père Noël du maker. | [EXISTE] |
| 6    | Appui suivant : l'avatar plonge dans le cadre 2026, puis la première slide s'affiche. | [EXISTE] |
| 7    | Slides : l'avatar réalise une figure entre deux slides, puis se replace de dos au premier plan. | [EXISTE] |

## Les cadres

Les images sont stockées dans `assets/images/cadres/`.

| Cadre | Contenu                                                      | Fichier                                                    |
| ----- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| 1     | Diplôme Excel (cliquable : radar Excel)                      | `diplome-excel.jpg`                                        |
| 2     | Session PPFS 2023 : Débloquez le potentiel de la Power Platform | `PPFS2023-Débloquez_le_potentiel_de_la_Power_Platform.jpg` |
| 3     | Certification Power Platform (cliquable : radar Power Platform) | `certification-power-platform.jpg`                      |
| 4     | Session PPFS 2026 (session actuelle)                         | `PPFS2026-l-it-quitte-la-dsi.png`                          |

Le cadre 2 rappelle la session PPFS 2023 et n'est pas interactif. Les cadres 1 et 3 affichent leur radar au clic (scores repris de l'ancienne slide 1 : Excel et Low code). Le 4e cadre est la porte d'entrée vers les slides. Les affiches 2022 et 2024 restent dans `assets/images/cadres/` mais ne sont plus affichées. Les quatre affiches restent entières et proportionnées, avec un cadre en bois visible et une fine marge intérieure.

Attention à la casse et aux accents des noms de fichiers (`.jpeg`, `.jpg`, `.PNG`, « Débloquez ») : ils doivent correspondre exactement aux références dans le code. Si un renommage est nécessaire, mettre à jour toutes les références.

## Slides intégrées et contenu à compléter

Fil rouge : la métaphore de Noël.

| Slide | Titre | Accroche en place | Reste à préciser |
| --- | --- | --- | --- |
| 1 | Les Maker font leur liste au Père Noël. | Retirée du déroulé : la liste au Père Noël est dans la bulle de l'atelier, les radars Excel et Power Platform sur les diplômes. Fichier conservé (type `wishlist` dans `presentationSlides` pour la réinsérer). | Aucun texte provisoire. |
| 2 | Livraison de cadeaux du Père Noël | Quatre cadeaux cliquables : un clic affiche ou masque le message du cadeau ; une étincelle signale les cadeaux pas encore ouverts. La touche d'avance ouvre le prochain cadeau non ouvert, puis la conclusion. | Aucun texte provisoire. |
| 3 | Le Père Noël n’existe pas. | Une seule image (`maker-cadeaux-enfants-tristes.png`) réunit les enfants en larmes et les quatre mauvais cadeaux, cliquables comme en slide 2 : collaboration, maîtrise, management et financement de l’IA. Pas de conclusion. | Aucun texte provisoire. |
| 4 | Gouverner c’est aider à utiliser | Les quatre cadeaux de la famille (vision plateforme, formation et accompagnement, coût des usages, BYO-AI) sont cliquables comme en slide 2. Ensuite, cinq bulles de pensée du père et de la mère (en alternance) affichent les phrases sur la gouvernance, dans l’image. Un clic sur un parent affiche sa pensée suivante. Pas de conclusion. | Aucun texte provisoire. |
| 5 | Le Père Noël n’existe pas | Retirée du déroulé : ses bulles de pensée sont maintenant dans la slide 4. Fichier conservé (type `steps` dans `presentationSlides` pour la réinsérer). | Aucun texte provisoire. |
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
    │   ├── atelier-noel.js     diplômes et radars de l'atelier, mode Noël et bulle de pensée
    │   ├── slide-wishlist.js   écriture animée de la liste de Noël (slide 1, retirée du déroulé)
    │   ├── slide-gifts.js      cadeaux cliquables, messages sur parchemin et bulles des parents (slides 2 à 4)
    │   ├── slide-pensees.js    bulles de pensée de l'ancienne slide 5 (retirée du déroulé)
    │   ├── slide-fireworks.js  ancien feu d'artifice des phrases (plus utilisé)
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
- Dans l'atelier, le premier appui d'avance passe en mode Noël et affiche la bulle de la liste au Père Noël ; l'appui suivant lance le plongeon. Le retour ferme d'abord les radars ouverts, puis quitte le mode Noël, puis revient à l'écran d'ouverture. Échap ferme les radars.
- Sur les slides 2 à 4, la touche d'avance ouvre le prochain cadeau pas encore ouvert ; en slide 4, elle affiche ensuite les bulles de pensée des parents une par une ; puis la conclusion s'il y en a une (seule la slide 2 en a). L'appui suivant passe à la slide suivante. Le retour annule la dernière action (clic ou touche), puis revient à la slide précédente.
- La slide 5 n'est plus dans le déroulé : après la slide 4, l'appui suivant passe directement à la slide 6 (conclusion).
- Depuis l'atelier, le retour ramène à l'écran d'ouverture quitté. Dans le carrousel et sur les autres slides, il affiche l'écran précédent. Lorsque les pastilles du carrousel ont le focus, les flèches les pilotent directement. La dernière slide ne boucle pas vers la première.
- Pendant l'entrée dans l'atelier, la plongée dans le cadre ou une transition vers la slide suivante, le retour annule la transition et restaure l'écran de départ.
- Ces touches ne doivent jamais faire défiler la page (`preventDefault`).
- Une animation en cours ne doit pas être déclenchée deux fois par des appuis répétés.
- Le focus clavier doit rester sur `index.html`, même quand une slide est affichée dans une iframe.

### Souris

- Le bouton « Démarrer la session » ouvre l'atelier. Dans l'atelier, un clic sur le diplôme Excel ou la certification Power Platform affiche ou masque son radar (bouton × ou clic ailleurs pour fermer) ; un clic sur le quatrième cadre fait avancer (mode Noël, puis plongeon).
- Sur les slides 2 à 4, un clic sur un cadeau affiche son message, un second clic le masque, un clic ailleurs le ferme. En slide 4, un clic sur le père ou la mère affiche sa pensée suivante. Les iframes ne reçoivent pas la souris : `index.html` leur transmet le clic et le survol par message.

### Animations de transition

- **Entrée dans l’atelier** : l’avatar reste devant le montant de la porte durant la traversée, puis passe dans le décor de l’atelier une fois entièrement dans l’ouverture.
- **Atelier → première slide** : l'avatar fléchit les genoux, bondit et plonge tête la première, bras tendus, dans le cadre 2026. Le cadre ondule à l'impact, puis l'avatar réapparaît de dos au premier plan de la première slide.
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
9. **[FAIT]** Version de Noël : titre « Senior Advisor » pour Nicolas Kirrmann ; diplôme Excel et certification Power Platform cliquables (radars) à la place des cadres 2022 et 2024 ; mode Noël de l'atelier avec bulle de la liste au Père Noël et bonnet de l'avatar ; cadeaux cliquables sur les slides 2 à 4 à la place des zooms ; image unique enfants en larmes + mauvais cadeaux en slide 3 ; bulles de pensée des parents en slide 5 à la place du feu d'artifice ; slide 1 retirée du déroulé.
10. **[FAIT]** Ajustements : titre de la slide 3 « Le Père Noël n’existe pas. » ; conclusions des slides 3 et 4 retirées ; bulles de pensée des parents déplacées dans l'image de la slide 4 ; slide 5 retirée du déroulé.
