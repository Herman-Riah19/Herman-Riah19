# Coding Rules — Frontend

## Rendu dynamique des collections

Les collections répétées de cartes, services, étapes ou autres éléments d'interface
doivent être décrites par des données typées et rendues avec `map`. Ne dupliquez pas le
JSX pour chaque élément.

- Les textes localisables doivent provenir des fichiers de messages (`messages/`).
- Chaque élément doit avoir une clé stable et unique.
- Les données propres à chaque élément (icône, libellé, contenu, variante) sont séparées
  du gabarit JSX partagé.
- Ne présentez pas de métriques, statuts ou résultats fictifs comme des données réelles.
