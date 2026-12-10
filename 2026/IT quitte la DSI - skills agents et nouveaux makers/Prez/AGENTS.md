# AGENTS.md : présentation PPFS 2026

## Périmètre de travail

Ce fichier s'applique uniquement au projet de présentation du PPFS 2026.

- La racine du projet est le répertoire qui contient ce fichier AGENTS.md.
- Travailler uniquement dans ce répertoire et ses sous-répertoires.
- Ne jamais modifier, déplacer ou supprimer un fichier situé en dehors de ce répertoire sans demande explicite.
- Les projets des autres années (PPFS 2022, 2023, 2024, etc.) sont hors périmètre : ne pas lire, utiliser ou copier leurs fichiers.
- **Seule exception** : l'affiche PPFS 2023 mentionnée dans « Les cadres » peut être copiée (lecture seule à la source) dans `assets/images/cadres/`. Aucun autre fichier des autres années ne doit être utilisé.
- Si une image attendue est introuvable, ne pas chercher ailleurs : le signaler et demander où elle se trouve.

## Contexte

La présentation est une session du **Power Platform French Summit (PPFS) 2026**.

Intervenants : **Pierre Bourdial** et **Nicolas Kirrmann** (Microsoft). Nicolas est présenté comme « Senior Advisor ».

Titre de la session : **L'IT quitte la DSI.** Voir aussi l'image du 4e cadre (`assets/images/cadres/PPFS2026-l-it-quitte-la-dsi.png`).

La présentation s'ouvre hors ligne depuis `index.html`. Cette page contient l'ouverture et l'atelier, pilote l'avatar et affiche quatre slides HTML locales, numérotées dans l'ordre de passage.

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
| 4    | Le premier « Next » affiche le radar Excel ; le deuxième affiche celui de Power Platform à côté. Les deux diplômes restent cliquables. | [EXISTE] |
| 5    | Le troisième « Next » ferme les deux radars, décore l'atelier (sapin, guirlandes, lumières et bonnet) et lance la bulle de la liste au Père Noël. | [EXISTE] |
| 6    | Appui suivant ou nouveau clic sur le 4e cadre : l'avatar plonge dans le cadre 2026, puis la slide 1 s'affiche. | [EXISTE] |
| 7    | Slides : l'avatar réalise une figure entre deux slides, puis se replace de dos au premier plan. | [EXISTE] |

La bulle de l'atelier présente cinq souhaits : plus simple à prendre en main ; moins rigide, plus adaptable à mon contexte ; un résultat qu'on aime ; des garde-fous, pas des barrières ; tout inclus.

## Les cadres

Les images sont stockées dans `assets/images/cadres/`.

| Cadre | Contenu                                                      | Fichier                                                    |
| ----- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| 1     | Diplôme Excel (cliquable : radar Excel)                      | `diplome-excel.jpg`                                        |
| 2     | Session PPFS 2023 : Débloquez le potentiel de la Power Platform | `PPFS2023-Débloquez_le_potentiel_de_la_Power_Platform.jpg` |
| 3     | Certification Power Platform (cliquable : radar Power Platform) | `certification-power-platform.jpg`                      |
| 4     | Session PPFS 2026 (session actuelle)                         | `PPFS2026-l-it-quitte-la-dsi.png`                          |

Le cadre 2 rappelle la session PPFS 2023 et n'est pas interactif. Les cadres 1 et 3 affichent leur radar (Excel et Power Platform) au clic ou avec « Next ». Le 4e cadre est la porte d'entrée vers les slides. Les quatre visuels restent entiers et proportionnés, avec un cadre en bois visible et une fine marge intérieure.

Attention à la casse et aux accents des noms de fichiers (`.jpeg`, `.jpg`, `.PNG`, « Débloquez ») : ils doivent correspondre exactement aux références dans le code. Si un renommage est nécessaire, mettre à jour toutes les références.

## Slides

Fil rouge : la métaphore de Noël.

| Slide | Titre | Contenu et interaction |
| --- | --- | --- |
| `slide-01-livraison-cadeaux.html` | Livraison de cadeaux du Père Noël | Quatre cadeaux cliquables : un clic affiche ou masque le message sur parchemin, sans zoom sur l'image. Une étincelle signale les cadeaux pas encore ouverts. Une conclusion suit les quatre cadeaux. |
| `slide-02-pere-noel.html` | Le Père Noël n’existe pas. | Une seule image (`maker-cadeaux-enfants-tristes.png`) réunit les enfants en larmes et les quatre mauvais cadeaux : collaboration, maîtrise, management et financement de l’IA. Pas de conclusion. |
| `slide-03-gouvernance.html` | Gouverner c’est aider à utiliser | Quatre cadeaux : vision plateforme, formation et accompagnement, coût des usages, BYO-AI. Les quatre messages de gouvernance apparaissent dans les bulles du père et de la mère. Pas de conclusion. |
| `slide-04-conclusion.html` | Aucun titre affiché | Logo PPFS centré en haut et message de remerciement invitant à donner un retour sur la session. Dans la présentation, l'avatar salue le public. |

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
│   ├── slide-01-livraison-cadeaux.html
│   ├── slide-02-pere-noel.html
│   ├── slide-03-gouvernance.html
│   └── slide-04-conclusion.html
└── assets/
    ├── css/
    │   ├── theme.css       variables de la DA (couleurs, polices)
    │   ├── main.css        styles de index.html
    │   ├── slide.css       styles communs aux slides
    │   └── noel.css        accent de Noël réutilisable
    ├── js/
    │   ├── lobby-effects.js     effets de l'ouverture et du fond des slides
    │   ├── atelier-noel.js     diplômes et radars de l'atelier, mode Noël et bulle de pensée
    │   ├── slide-gifts.js      cadeaux cliquables, messages sur parchemin et bulles des parents (slides 1 à 3)
    │   └── session-carousel.js  navigation et animations de l'avatar
    └── images/
        ├── cadres/        visuels des 4 cadres
        ├── bulle-pensee.svg, noel-sapin.png, noel-guirlande.png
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

- Une slide = un fichier HTML dans `slides/`, nommé `slide-XX-sujet.html` (numéro de passage sur deux chiffres).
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
| Flèche droite, Page suivante (PageDown), Espace | Ouvrir l'atelier, afficher les radars Excel puis Power Platform, activer le mode Noël, plonger vers la slide 1, puis avancer dans les interactions ou passer à la slide suivante. |
| Flèche gauche, Page précédente (PageUp) | Annuler l'interaction précédente ou revenir à l'écran précédent ; annuler une transition en cours vers l'avant. |
| Échap | Fermer les radars de l'atelier. |

- Les télécommandes de présentation envoient généralement PageDown et PageUp : ces touches doivent fonctionner comme les flèches.
- Dans l'atelier, « Next » affiche successivement Excel, puis Power Platform sans fermer Excel, puis les décorations et la liste au Père Noël après avoir fermé les deux radars. Le quatrième appui lance le plongeon. Le retour ferme d'abord les radars ouverts, puis quitte le mode Noël, puis revient à l'écran d'ouverture. Échap ferme les radars.
- Sur les slides 1 à 3, la touche d'avance ouvre le prochain cadeau pas encore ouvert. Après les cadeaux viennent le message de conclusion en slide 1 ou les bulles des parents en slide 3, puis la slide suivante. Le retour annule la dernière action (clic ou touche), puis revient à la slide précédente ou à l'atelier depuis la slide 1.
- Depuis l'atelier, le retour ramène à l'écran d'ouverture quitté. Dans le carrousel et sur les autres slides, il affiche l'écran précédent. Lorsque les pastilles du carrousel ont le focus, les flèches les pilotent directement. La dernière slide ne boucle pas vers la première.
- Pendant l'entrée dans l'atelier, la plongée dans le cadre ou une transition vers la slide suivante, le retour annule la transition et restaure l'écran de départ.
- Ces touches ne doivent jamais faire défiler la page (`preventDefault`).
- Une animation en cours ne doit pas être déclenchée deux fois par des appuis répétés.
- Le focus clavier doit rester sur `index.html`, même quand une slide est affichée dans une iframe.

### Souris

- Le bouton « Démarrer la session » ouvre l'atelier. Dans l'atelier, un clic sur le diplôme Excel ou la certification Power Platform affiche ou masque son radar (bouton × ou clic ailleurs pour fermer) ; un clic sur le quatrième cadre fait avancer comme « Next ».
- Sur les slides 1 à 3, un clic sur un cadeau affiche son message, un second clic le masque, un clic ailleurs le ferme. En slide 3, un clic sur le père ou la mère affiche sa pensée suivante. Les iframes ne reçoivent pas la souris : `index.html` leur transmet le clic et le survol par message.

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
- [ ] la navigation fonctionne à la souris et au clavier (flèches, PageDown/PageUp), dans les deux sens lorsque c'est prévu : radars, Noël, plongeon, cadeaux, pensées, clôture ;
- [ ] les touches ne font pas défiler la page ;
- [ ] les transitions révèlent la bonne slide dans les deux sens, et le mode mouvement réduit les désactive ;
- [ ] `index.html` fonctionne ouvert directement depuis le disque, sans connexion Internet ;
- [ ] aucune ressource distante n'est chargée ;
- [ ] la console du navigateur ne montre aucune erreur (fichier introuvable, script en erreur) ;
- [ ] un court résumé des fichiers modifiés est fourni.

## Todo

À réaliser une par une, uniquement sur demande explicite.

1. **[FAIT]** Rendre l'ouverture et l'atelier existants autonomes hors ligne : les fichiers nécessaires sont locaux et l'export Squarespace et ses scripts de suivi ne sont plus chargés.
2. **[FAIT]** Préparer les pages autonomes et `assets/css/slide.css` pour les styles communs.
3. **[FAIT]** Afficher les quatre visuels locaux sans recadrage ni déformation, avec un cadre en bois apparent et une fine marge intérieure.
4. **[FAIT]** Déclencher l'entrée dans l'atelier avec Flèche droite, PageDown (télécommande) ou Espace, sans défilement ni relance de l'animation.
5. **[FAIT]** Ajouter le plongeon dans le 4e cadre et les transitions aléatoires entre slides dans les deux sens, avec affichage direct en mouvement réduit.
6. **[FAIT]** Finaliser le contenu des slides et le salut final de l'avatar.
7. **[FAIT]** Corriger la profondeur du passage de porte et le trajet au sol autour de l'établi ; ajouter un coucou aléatoire pendant la marche d'introduction.
8. **[FAIT]** Intégrer la version de Noël de Nicolas : radars sur les diplômes, liste dans la bulle de l'atelier, cadeaux cliquables sans zoom, nouvelle illustration des mauvais cadeaux et pensées des parents.
9. **[FAIT]** Enchaîner les radars, le mode Noël et le plongeon avec « Next », puis renommer les quatre slides dans l'ordre de passage et retirer les anciennes pages et leurs ressources inutilisées.
