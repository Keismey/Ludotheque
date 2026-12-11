# Ludothèque

Petits jeux pour enfant de 4 ans, sans texte, sans pub, sans échec. Chaque jeu est un seul fichier HTML qui marche au doigt et à la souris.

Page d'accueil : `index.html`, avec une grosse vignette par jeu.

## Ajouter un jeu
1. Mettre le jeu dans `jeux/<nom>/index.html`.
2. Ajouter sa vignette carrée dans `img/<nom>.jpg`.
3. Ajouter une ligne au tableau `JEUX` dans `index.html`.
4. Ajouter le jeu et sa vignette à `FILES` dans `sw.js` et changer `VERSION` (hors connexion).

Le site est une PWA : on peut l'installer sur l'écran d'accueil, et tous les jeux marchent ensuite sans connexion.

Dans chaque jeu, une croix rouge sous le cadenas (lien `id="bX"` vers `../../`, à copier juste après la ligne du cadenas) ramène à l'accueil. L'espace parent (cadenas à maintenir 2 secondes) contient aussi le bouton « Retour aux jeux ».
