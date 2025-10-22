import type { Player, Question, Buzz } from "../types";

/**
 * Génère un code de lobby aléatoire
 */
export const generateLobbyCode = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Génère un nom de joueur aléatoire
 */
export const generatePlayerName = (): string => {
  const names = [
    "Joueur",
    "Gamer",
    "Player",
    "Quizzer",
    "Challenger",
    "Master",
    "Expert",
    "Pro",
    "Champion",
    "Winner",
  ];
  const numbers = Math.floor(Math.random() * 1000);
  return `${names[Math.floor(Math.random() * names.length)]} ${numbers}`;
};

/**
 * Génère une couleur aléatoire pour un joueur
 */
export const generatePlayerColor = (): string => {
  const colors = [
    "#3b82f6",
    "#10b981",
    "#ef4444",
    "#f59e0b",
    "#8b5cf6",
    "#06b6d4",
    "#84cc16",
    "#f97316",
    "#ec4899",
    "#6366f1",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Calcule les points d'un buzz basé sur le temps de réponse
 */
export const calculateBuzzPoints = (
  basePoints: number,
  timeSinceStart: number,
  maxTime: number = 30
): number => {
  const timeBonus = Math.max(0, maxTime - timeSinceStart);
  return basePoints + Math.floor(timeBonus * 0.5);
};

/**
 * Trie les buzz par ordre d'arrivée et attribue les positions
 */
export const sortBuzzesByTime = (buzzes: Buzz[]): Buzz[] => {
  return buzzes
    .sort((a, b) => a.time_since_start - b.time_since_start)
    .map((buzz, index) => ({ ...buzz, position: index + 1 }));
};

/**
 * Mélange un tableau de questions
 */
export const shuffleQuestions = (questions: Question[]): Question[] => {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Mélange les options d'une question
 */
export const shuffleQuestionOptions = (question: Question): Question => {
  const shuffledOptions = [...question.options];
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [
      shuffledOptions[j],
      shuffledOptions[i],
    ];
  }

  // Ajuster l'index de la bonne réponse
  const correctAnswer = question.options[question.correct];
  const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);

  return {
    ...question,
    options: shuffledOptions,
    correct: newCorrectIndex,
  };
};

/**
 * Génère un délai aléatoire pour simuler la latence réseau
 */
export const randomDelay = (min: number = 500, max: number = 2000): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Simule une erreur réseau aléatoire
 */
export const simulateNetworkError = (errorRate: number = 0.1): boolean => {
  return Math.random() < errorRate;
};

/**
 * Formate le temps en secondes en format lisible
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

/**
 * Calcule le score moyen des joueurs
 */
export const calculateAverageScore = (players: Player[]): number => {
  if (players.length === 0) return 0;
  const totalScore = players.reduce((sum, player) => sum + player.score, 0);
  return Math.round(totalScore / players.length);
};

/**
 * Trouve le joueur avec le meilleur score
 */
export const findBestPlayer = (players: Player[]): Player | null => {
  if (players.length === 0) return null;
  return players.reduce((best, current) =>
    current.score > best.score ? current : best
  );
};

/**
 * Génère des statistiques de jeu
 */
export const generateGameStats = (players: Player[], buzzes: Buzz[]) => {
  const totalAnswers = buzzes.length;
  const correctAnswers = buzzes.filter((buzz) => buzz.points > 0).length;
  const averageResponseTime =
    buzzes.length > 0
      ? buzzes.reduce((sum, buzz) => sum + buzz.time_since_start, 0) /
        buzzes.length
      : 0;
  const bestPlayer = findBestPlayer(players);
  const averageScore = calculateAverageScore(players);

  return {
    totalAnswers,
    correctAnswers,
    accuracy: totalAnswers > 0 ? (correctAnswers / totalAnswers) * 100 : 0,
    averageResponseTime: Math.round(averageResponseTime * 10) / 10,
    bestPlayer,
    averageScore,
    totalPlayers: players.length,
  };
};

/**
 * Valide un nom de joueur
 */
export const validatePlayerName = (
  name: string
): { valid: boolean; error?: string } => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: "Le nom ne peut pas être vide" };
  }

  if (name.trim().length < 2) {
    return {
      valid: false,
      error: "Le nom doit contenir au moins 2 caractères",
    };
  }

  if (name.trim().length > 20) {
    return { valid: false, error: "Le nom ne peut pas dépasser 20 caractères" };
  }

  return { valid: true };
};

/**
 * Valide un code de lobby
 */
export const validateLobbyCode = (
  code: string
): { valid: boolean; error?: string } => {
  if (!code || code.trim().length === 0) {
    return { valid: false, error: "Le code ne peut pas être vide" };
  }

  if (code.trim().length !== 8) {
    return {
      valid: false,
      error: "Le code doit contenir exactement 8 caractères",
    };
  }

  if (!/^[A-Z0-9]+$/.test(code.trim())) {
    return {
      valid: false,
      error:
        "Le code ne peut contenir que des lettres majuscules et des chiffres",
    };
  }

  return { valid: true };
};
