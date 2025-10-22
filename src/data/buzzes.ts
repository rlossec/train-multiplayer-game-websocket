import type { Buzz } from "../types/lobby/buzz";
import type { User } from "../types/user";

// Utilisateurs pour les buzz
const BUZZ_USERS: User[] = [
  {
    id: "buzz-user-1",
    name: "Joueur 1",
    color: "#10b981",
    websocket_id: "ws-buzz-1",
  },
  {
    id: "buzz-user-2",
    name: "Joueur 2",
    color: "#ef4444",
    websocket_id: "ws-buzz-2",
  },
  {
    id: "buzz-user-3",
    name: "Joueur 3",
    color: "#f59e0b",
    websocket_id: "ws-buzz-3",
  },
  {
    id: "buzz-user-4",
    name: "Joueur 4",
    color: "#8b5cf6",
    websocket_id: "ws-buzz-4",
  },
];

// Buzz de simulation pour différents scénarios
export const MOCK_BUZZES: Buzz[] = [
  {
    user: BUZZ_USERS[0],
    answer: "Paris",
    buzzer_time: 5,
    buzz_points: 10,
  },
  {
    user: BUZZ_USERS[1],
    answer: "Lyon",
    buzzer_time: 8,
    buzz_points: 0,
  },
  {
    user: BUZZ_USERS[2],
    answer: "Paris",
    buzzer_time: 12,
    buzz_points: 8,
  },
  {
    user: BUZZ_USERS[3],
    answer: "Marseille",
    buzzer_time: 15,
    buzz_points: 0,
  },
];

// Buzz par question (pour la simulation)
export const BUZZES_BY_QUESTION: Record<string, Buzz[]> = {
  "Quelle est la capitale de la France ?": [
    MOCK_BUZZES[0], // Paris - correct
    MOCK_BUZZES[1], // Lyon - incorrect
    MOCK_BUZZES[2], // Paris - correct mais plus lent
    MOCK_BUZZES[3], // Marseille - incorrect
  ],
  "Quel est le plus grand océan du monde ?": [
    {
      user: BUZZ_USERS[0],
      answer: "Pacifique",
      buzzer_time: 3,
      buzz_points: 15,
    },
    {
      user: BUZZ_USERS[1],
      answer: "Atlantique",
      buzzer_time: 7,
      buzz_points: 0,
    },
  ],
};

// Génération de buzz aléatoires pour la simulation
export const generateRandomBuzz = (users: User[]): Buzz => {
  const randomUser = users[Math.floor(Math.random() * users.length)];
  const randomAnswer = ["Réponse A", "Réponse B", "Réponse C", "Réponse D"][
    Math.floor(Math.random() * 4)
  ];
  const randomTime = Math.floor(Math.random() * 30);
  const randomPoints = Math.random() > 0.5 ? Math.floor(Math.random() * 20) : 0;

  return {
    user: randomUser,
    answer: randomAnswer,
    buzzer_time: randomTime,
    buzz_points: randomPoints,
  };
};
