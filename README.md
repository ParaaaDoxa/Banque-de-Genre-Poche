# Poche

Jam de poche de la Banque de Genres : grille d'accords, boucle, carnet d'idées.

- Appli : https://paraaadoxa.github.io/Banque-de-Genre-Poche/
- Installable (Chrome → ⋮ → Ajouter à l'écran d'accueil), fonctionne hors ligne.
- Carnet et défis synchronisés dans le dossier caché de Google Drive (appDataFolder).
- Mise à jour publiée : changer `VERSION` dans `sw.js`.

## Règle : `genres.js` fait foi
Genres, sous-genres, tempos, modes, timbres, structures types et sources vivent dans **`genres.js`**, la source unique partagée avec la **Banque de genres** (artefact « Banque de Genre Interactives »).
- Poche le lit directement. La Banque en reçoit une copie, republiée par Claude à chaque changement.
- On ne modifie les genres que dans `genres.js`, jamais dans `index.html`.
- Règle de fusion : le plus riche possible, sans doublon, la version la mieux sourcée gagne. ✓ recoupé · ◌ estimé ou dérivé.
- Ce qui n'existe pas dans la Banque (le Rap) porte `pocheSeul` : la Banque l'ignore.
- Un sous-genre renommé garde son ancien nom dans `ancien`, pour que les idées du Carnet le retrouvent.
