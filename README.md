# Élémentia

Un jeu de cartes de créatures pour jouer en famille, sur tablette, téléphone ou ordinateur.
Feu, Eau, Plante : place tes créatures dans trois couloirs et protège ton Gardien !

**Jouer :** https://gregmey0.github.io/elementia/

## Version actuelle (v1)

- Partie contre l'ordinateur (facile ou normal), règles niveau 1 ou niveau 2.
- 3 decks de départ (Braise et Sève, Sève et Marée, Marée et Braise) et 6 Gardiens.
- Chaque carte peut être lue à voix haute (bouton « Écouter »).
- Galerie des 77 cartes du set.
- Fonctionne hors ligne une fois chargé, et s'installe comme une appli.

Prochaine étape : le jeu en ligne, tablette contre tablette ou contre navigateur.

## Installer sur la tablette Android

1. Ouvrir l'adresse du jeu dans Chrome.
2. Menu ⋮ puis « Ajouter à l'écran d'accueil » (ou « Installer l'application »).
3. L'icône Élémentia lance le jeu en plein écran.

Pour la lecture à voix haute, la tablette doit avoir une voix française
(Paramètres > Accessibilité > Synthèse vocale).

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| `js/cards.js` | Les cartes, les Gardiens et les decks (généré par `tools/gen_cards.py`) |
| `js/engine.js` | Le moteur de règles : pur, sans affichage, réutilisé pour le jeu en ligne |
| `js/ai.js` | L'adversaire ordinateur |
| `js/art.js` | Les illustrations en SVG |
| `js/app.js` | L'interface : menu, plateau, animations, voix |
| `tests/engine.test.mjs` | Tests du moteur et parties simulées (`node tests/engine.test.mjs`) |

## Modifier ou ajouter des cartes

1. Modifier `tools/cartes.py` (une ligne par carte) et, si besoin, les effets dans `tools/gen_cards.py`.
2. Lancer `python3 tools/gen_cards.py` pour régénérer `js/cards.js`.
3. Lancer `node tests/engine.test.mjs` pour vérifier que tout fonctionne.
4. Changer le numéro de version `CACHE` dans `sw.js` pour que les tablettes récupèrent la nouvelle version.

Les icônes de mots-clés et les créatures sont dessinées à la main dans `js/art.js`.
