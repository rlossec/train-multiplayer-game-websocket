# Organisation des Données Mockées

Ce dossier contient toutes les données de simulation organisées par type pour faciliter la maintenance et l'extension.

## Structure des Fichiers

### `lobbies.ts`

Contient les données des lobbies publics disponibles :

- `MOCK_LOBBIES` : Liste des lobbies avec leurs informations de base
- Codes, noms, nombre de joueurs, statut admin, etc.

### `players.ts`

Contient les données des joueurs :

- `MOCK_PLAYERS` : Liste générale des joueurs disponibles
- `PLAYERS_BY_LOBBY` : Association des joueurs par lobby
- Permet de simuler différents scénarios de joueurs

### `questions.ts`

Contient toutes les questions de quiz :

- `MOCK_QUESTIONS` : Liste complète de toutes les questions
- `QUESTIONS_BY_CATEGORY` : Questions organisées par catégorie
- `QUESTIONS_BY_DIFFICULTY` : Questions organisées par niveau
- 20+ questions dans 8 catégories différentes

### `buzzes.ts`

Contient les données des réponses (buzz) :

- `MOCK_BUZZES` : Exemples de buzz génériques
- `BUZZES_BY_QUESTION` : Buzz spécifiques par question
- `generateRandomBuzz()` : Fonction pour générer des buzz aléatoires

### `constants.ts`

Contient toutes les constantes et configurations :

- `PLAYER_COLORS` : Couleurs disponibles pour les joueurs
- `QUESTION_CATEGORIES` : Liste des catégories de questions
- `DIFFICULTY_LEVELS` : Niveaux de difficulté avec points
- `DEFAULT_CONFIG` : Configuration par défaut
- `SIMULATION_MESSAGES` : Messages pour la simulation
- `RANDOM_PLAYER_NAMES` : Noms aléatoires pour les joueurs

## Utilisation

### Import simple

```typescript
import { MOCK_LOBBIES, MOCK_QUESTIONS } from "../data";
```

### Import spécifique

```typescript
import { MOCK_LOBBIES } from "../data/lobbies";
import { QUESTIONS_BY_CATEGORY } from "../data/questions";
```

### Utilisation dans les services

```typescript
import { MOCK_QUESTIONS } from "../data/questions";
import { PLAYERS_BY_LOBBY } from "../data/players";
```

## Extension

### Ajouter de nouvelles questions

1. Ouvrir `questions.ts`
2. Ajouter la question dans `MOCK_QUESTIONS`
3. La question sera automatiquement disponible dans les catégories

### Ajouter de nouveaux lobbies

1. Ouvrir `lobbies.ts`
2. Ajouter le lobby dans `MOCK_LOBBIES`
3. Optionnellement, ajouter des joueurs dans `players.ts` avec `PLAYERS_BY_LOBBY`

### Ajouter de nouvelles catégories

1. Ouvrir `constants.ts`
2. Ajouter la catégorie dans `QUESTION_CATEGORIES`
3. Ajouter des questions dans cette catégorie dans `questions.ts`

## Avantages de cette Organisation

1. **Séparation claire** : Chaque type de données a son propre fichier
2. **Facilité de maintenance** : Modifier une catégorie sans affecter les autres
3. **Réutilisabilité** : Les données peuvent être importées sélectivement
4. **Extensibilité** : Facile d'ajouter de nouvelles données
5. **Performance** : Import seulement des données nécessaires
6. **Lisibilité** : Structure claire et documentée

## Migration

L'ancien fichier `mockData.ts` est maintenant déprécié mais reste compatible. Il re-exporte toutes les nouvelles données pour éviter de casser le code existant.

Pour migrer vers la nouvelle structure :

1. Remplacer `import { ... } from "../data/mockData"` par `import { ... } from "../data"`
2. Utiliser les imports spécifiques quand possible pour de meilleures performances
