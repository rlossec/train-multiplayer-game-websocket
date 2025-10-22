// Export de toutes les données mockées
export * from "./lobbies";
export * from "./players";
export * from "./questions";
export * from "./buzzes";
export * from "./constants";

// Export des données principales pour faciliter l'import
export { MOCK_LOBBIES } from "./lobbies";
export { MOCK_PLAYERS, PLAYERS_BY_LOBBY } from "./players";
export {
  MOCK_QUESTIONS,
  QUESTIONS_BY_CATEGORY,
  QUESTIONS_BY_DIFFICULTY,
} from "./questions";
export { MOCK_BUZZES, BUZZES_BY_QUESTION, generateRandomBuzz } from "./buzzes";
export {
  PLAYER_COLORS,
  QUESTION_CATEGORIES,
  DIFFICULTY_LEVELS,
  DEFAULT_CONFIG,
} from "./constants";
