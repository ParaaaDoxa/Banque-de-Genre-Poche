# Poche

Jam de poche de la Banque de Genres : grille d'accords, boucle, carnet d'idées.

- Appli : https://paraaadoxa.github.io/Banque-de-Genre-Poche/
- Installable (Chrome → ⋮ → Ajouter à l'écran d'accueil), fonctionne hors ligne.
- Carnet et défis synchronisés dans le dossier caché de Google Drive (appDataFolder).
- Mise à jour publiée : changer `VERSION` dans `sw.js`.

## Règle : la Banque de genres fait foi
Genres, sous-genres, tempos, modes, structures types et sources viennent de l'appli **Banque de genres** (artefact « Banque de Genre Interactives », projet Musique).
À chaque modification de la Banque sur ces points, reporter le changement dans Poche :
- `GEN6`, `GSUB` (sous-genres, tempos, modes, timbre) et `GPF` dans `index.html`
- `OPSTR` (structures types et niveau de confiance)
- `g7d()` (genres en accords de 7e par défaut)
- les sources affichées
Ce qui n'existe pas dans la Banque (le Rap, par exemple) reste un repère propre à Poche, avec son niveau de confiance.
