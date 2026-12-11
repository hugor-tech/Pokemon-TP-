# Pokédex

Application web développée avec **React** et **Vite** permettant d'explorer le Pokédex via la **PokéAPI**, de rechercher un Pokémon en direct et de consulter sa fiche détaillée.

## Fonctionnalités

- **Catalogue paginé :** Affichage des Pokémon sous forme de grille (12 par page) avec sprites, noms et boutons **Précédent** / **Suivant**[cite: 2].
- **Recherche en temps réel :** Barre de filtrage instantané (`Rechercher un Pokémon...`) directement depuis la page d'accueil[cite: 2].
- **Fiche détaillée par Pokémon :**
  - Nom, numéro de Pokédex (`# 1`, `# 2`, etc.) et sprite[cite: 3]
  - Caractéristiques physiques : poids, taille et types[cite: 3]
  - Statistiques de base : HP, Attack, Defense, Special-Attack, Special-Defense, Speed[cite: 3]
  - Liste des capacités (*Moveset*)[cite: 3]
- **Navigation rapide :** Barre de navigation supérieure (`Home`, `pokemon ID`) et passage direct au Pokémon suivant depuis sa fiche[cite: 2, 3].
- **Interface sombre (*Dark Mode*) :** Design épuré basé sur des cartes interactives.

## Stack technique

- **Frontend :** React, Vite, JavaScript (ES6+), CSS
- **API :** [PokéAPI](https://pokeapi.co/)
- **Qualité de code :** ESLint (`eslint.config.js`)
- **CI / CD :** GitHub Actions (`.github/workflows`)

## Installation et lancement en local

1. Cloner le dépôt :
   ```bash
   git clone [https://github.com/hugor-tech/](https://github.com/hugor-tech/)[NOM_DU_DEPOT].git
   cd [NOM_DU_DEPOT]
