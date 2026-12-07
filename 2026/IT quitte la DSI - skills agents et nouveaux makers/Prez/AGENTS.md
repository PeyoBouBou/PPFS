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

La présentation est animée par un petit avatar, dans une page HTML unique (`index.html`) qui s'ouvre dans un navigateur, sans connexion Internet.

## Éléments existants à préserver

Une partie des animations et des éléments visuels est déjà implémentée dans `index.html`.

Avant toute modification :

1. Analyser l'implémentation existante.
2. Identifier les éléments et animations qui fonctionnent déjà.
3. Préserver le comportement visuel et les animations existantes.
4. Étendre l'implémentation actuelle plutôt que de la reconstruire.

Ne jamais remplacer ou réécrire une animation existante et fonctionnelle sans demande explicite.

Les éléments marqués **[EXISTE]** dans le déroulé ci-dessous sont implémentés et doivent être préservés. Les éléments marqués **[À FAIRE]** restent à réaliser, uniquement sur demande explicite.

## Déroulé de la présentation

Chaque étape avance avec la flèche droite (ou un clic sur l'élément indiqué).

| #    | Étape                                                        | Statut                                                       |
| ---- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 1    | Carrousel d'ouverture animé par l'avatar : titre et intervenants, remerciements aux sponsors, puis self check-in (QR code de l'Amphi C001). | [EXISTE] |
| 2    | Au clic sur « Démarrer la session », ou avec Flèche droite, PageDown ou Espace : zoom sur l'avatar, qui franchit la porte de l'atelier. | [EXISTE] |
| 3    | Dans l'atelier, l'avatar fait le tour de l'établi et s'accoude sur l'établi l'air pensif. | [EXISTE]                                                     |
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

Les trois premiers cadres rappellent les sessions déjà présentées lors des précédents PPFS. Le 4e cadre est la porte d'entrée vers les slides.

Attention à la casse et aux accents des noms de fichiers (`.jpeg`, `.jpg`, `.PNG`, « Débloquez ») : ils doivent correspondre exactement aux références dans le code. Si un renommage est nécessaire, mettre à jour toutes les références.

## Slides prévues

Fil rouge : la métaphore de Noël.

| Slide | Titre              | Idée                                                         |
| ----- | ------------------ | ------------------------------------------------------------ |
| 1     | Maker, what else ? | Faire sa liste de Noël cette année.                          |
| 2     | Les avantages      | C'est top pour les makers : le Père Noël ouvre 4 boîtes de cadeaux. |
| 3     | Les dérives        | D'autres paquets cadeaux, moins jolis, arrivent avec.        |
| 4     | Gouvernance ?      | Les parents aident à utiliser les cadeaux : accompagnement au parc. |
| 5     | Gouvernance ?      | Les parents expliquent que le Père Noël n'existe pas.        |
| 6     | Conclusion         | Remerciements et appel au vote pour la session.              |

Le contenu sera affiné au fur et à mesure : ne pas inventer de contenu au-delà de ces idées sans demande explicite. Utiliser des textes provisoires clairement identifiables (ex. `[À compléter]`).

## Direction artistique

- Reprendre la DA du Power Platform French Summit : https://www.powerplatformfrenchsummit.com/
- Le site sert uniquement de référence visuelle. La présentation ne doit jamais le charger ni en dépendre.
- Centraliser les couleurs, polices et tailles dans des variables CSS, dans `assets/css/theme.css`.
- Les slides et `index.html` utilisent ces variables : ne pas recopier les valeurs en dur dans chaque fichier.

## Architecture

La présentation doit rester simple, modulaire et facilement modifiable.

### Arborescence cible

```
/
├── AGENTS.md
├── index.html              point d'entrée
├── slides/
│   ├── slide-01.html
│   ├── slide-02.html
│   └── ...
└── assets/
    ├── css/
    │   ├── theme.css       variables de la DA (couleurs, polices)
    │   ├── main.css        styles de index.html
    │   └── slide.css       styles communs aux slides
    ├── js/
    │   └── ...             scripts (navigation, animations)
    ├── images/
    │   ├── cadres/         images des 4 cadres
    │   └── ...             avatar, atelier, autres visuels
    ├── fonts/              polices locales
    └── media/              autres médias éventuels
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
- `index.html` affiche les slides via une `<iframe>`. Ne pas utiliser `fetch()` ou `XMLHttpRequest` pour charger les slides : ces appels sont bloqués quand la page est ouverte directement depuis le disque (`file://`).
- L'ordre des slides est défini à un seul endroit (une liste dans le script de navigation), pour pouvoir ajouter, retirer ou réordonner une slide facilement.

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
| Flèche droite, Page suivante (PageDown), Espace | Étape ou slide suivante |
| Flèche gauche, Page précédente (PageUp) | Étape ou slide précédente, lorsque c'est pertinent |

- Les télécommandes de présentation envoient généralement PageDown et PageUp : ces touches doivent fonctionner comme les flèches.
- Depuis la slide 1, le retour ramène à l'atelier ; depuis l'atelier, il ramène à l'écran d'ouverture quitté. Dans le carrousel et sur les autres slides, il affiche l'écran précédent. La dernière slide ne boucle pas vers la première.
- Pendant l'entrée dans l'atelier, la plongée dans le cadre ou une transition vers la slide suivante, le retour annule la transition et restaure l'écran de départ.
- Entre deux slides, dans les deux sens, l'avatar tire au hasard une figure dans la bibliothèque (`slideTricks`). Roue : l'avatar sort et revient par la droite, tandis que la nouvelle slide glisse depuis la droite. Plongeon : la slide se révèle en cercle au point d'impact. Portail : une porte se révèle du bas vers le haut à côté de l'avatar, qui la franchit pendant le zoom vers la slide de destination. Une figure n'est pas rejouée deux fois de suite. En mode mouvement réduit, les slides s'enchaînent sans figure.
- Ces touches ne doivent jamais faire défiler la page (`preventDefault`).
- Une animation en cours ne doit pas être déclenchée deux fois par des appuis répétés.
- Le focus clavier doit rester sur `index.html`, même quand une slide est affichée dans une iframe.

### Souris

- Les éléments interactifs (bouton de départ, 4e cadre, etc.) doivent pouvoir être activés par clic.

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