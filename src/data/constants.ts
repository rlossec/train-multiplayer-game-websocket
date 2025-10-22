// Couleurs prédéfinies pour les joueurs
export const PLAYER_COLORS = [
  "#3b82f6", // Bleu
  "#10b981", // Vert
  "#ef4444", // Rouge
  "#f59e0b", // Orange
  "#8b5cf6", // Violet
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#f97316", // Orange foncé
  "#ec4899", // Rose
  "#6366f1", // Indigo
  "#f43f5e", // Rose foncé
  "#22c55e", // Vert émeraude
  "#eab308", // Jaune
  "#a855f7", // Violet foncé
  "#06b6d4", // Cyan foncé
];

// Catégories de questions disponibles
export const QUESTION_CATEGORIES = [
  "Géographie",
  "Histoire",
  "Sciences",
  "Art",
  "Littérature",
  "Musique",
  "Sport",
  "Cinéma",
  "Technologie",
  "Nature",
  "Cuisine",
  "Voyage",
];

// Niveaux de difficulté
export const DIFFICULTY_LEVELS = [
  { label: "Facile", points: 5, color: "#10b981" },
  { label: "Moyen", points: 10, color: "#f59e0b" },
  { label: "Difficile", points: 15, color: "#ef4444" },
  { label: "Expert", points: 20, color: "#8b5cf6" },
];

// Configuration par défaut
export const DEFAULT_CONFIG = {
  colors: PLAYER_COLORS,
  maxPlayers: 12,
  minPlayers: 2,
  questionTimeLimit: 30, // secondes
  lobbyCodeLength: 8,
  maxQuestionsPerGame: 10,
  minQuestionsPerGame: 5,
};

// Messages de simulation
export const SIMULATION_MESSAGES = {
  playerJoined: [
    "Un nouveau joueur a rejoint le lobby !",
    "Bienvenue dans la partie !",
    "Un challenger arrive !",
    "Nouveau joueur détecté !",
  ],
  playerLeft: [
    "Un joueur a quitté le lobby",
    "Joueur déconnecté",
    "Un joueur nous a quittés",
    "Déconnexion détectée",
  ],
  gameStarted: [
    "La partie commence !",
    "C'est parti !",
    "Que le meilleur gagne !",
    "Le jeu est lancé !",
  ],
  questionChanged: [
    "Nouvelle question !",
    "Question suivante !",
    "Prochaine question !",
    "Nouveau défi !",
  ],
  answerCorrect: ["Bonne réponse !", "Correct !", "Excellent !", "Parfait !"],
  answerIncorrect: [
    "Mauvaise réponse",
    "Incorrect",
    "Dommage !",
    "Pas cette fois",
  ],
};

// Noms de joueurs aléatoires
export const RANDOM_PLAYER_NAMES = [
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
  "Ace",
  "Hero",
  "Star",
  "Legend",
  "Boss",
  "King",
  "Queen",
  "Warrior",
  "Ninja",
  "Wizard",
];
