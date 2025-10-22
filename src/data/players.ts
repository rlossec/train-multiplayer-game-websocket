import type { Player } from "../types/lobby/player";
import type { User } from "../types/user";

// Utilisateurs de simulation
const MOCK_USERS: User[] = [
  {
    id: "user-1",
    name: "Admin",
    color: "#3b82f6",
    websocket_id: "ws-1",
  },
  {
    id: "user-2",
    name: "Joueur 1",
    color: "#10b981",
    websocket_id: "ws-2",
  },
  {
    id: "user-3",
    name: "Joueur 2",
    color: "#ef4444",
    websocket_id: "ws-3",
  },
  {
    id: "user-4",
    name: "Joueur 3",
    color: "#f59e0b",
    websocket_id: "ws-4",
  },
  {
    id: "user-5",
    name: "Joueur 4",
    color: "#8b5cf6",
    websocket_id: "ws-5",
  },
  {
    id: "user-6",
    name: "Joueur 5",
    color: "#06b6d4",
    websocket_id: "ws-6",
  },
  {
    id: "user-7",
    name: "Joueur 6",
    color: "#84cc16",
    websocket_id: "ws-7",
  },
  {
    id: "user-8",
    name: "Joueur 7",
    color: "#f97316",
    websocket_id: "ws-8",
  },
];

// Joueurs de simulation pour différents lobbies
export const MOCK_PLAYERS: Player[] = [
  {
    user: MOCK_USERS[0],
    score: 0,
  },
  {
    user: MOCK_USERS[1],
    score: 15,
  },
  {
    user: MOCK_USERS[2],
    score: 10,
  },
  {
    user: MOCK_USERS[3],
    score: 25,
  },
  {
    user: MOCK_USERS[4],
    score: 5,
  },
  {
    user: MOCK_USERS[5],
    score: 20,
  },
  {
    user: MOCK_USERS[6],
    score: 30,
  },
  {
    user: MOCK_USERS[7],
    score: 12,
  },
];

// Joueurs par lobby (pour la simulation)
export const PLAYERS_BY_LOBBY: Record<string, Player[]> = {
  ABC12345: [
    MOCK_PLAYERS[0], // Admin
    MOCK_PLAYERS[1], // Joueur 1
    MOCK_PLAYERS[2], // Joueur 2
  ],
  XYZ67890: [
    MOCK_PLAYERS[0], // Admin (différent)
  ],
  DEF98765: [
    MOCK_PLAYERS[0], // Admin
    MOCK_PLAYERS[3], // Joueur 3
    MOCK_PLAYERS[4], // Joueur 4
    MOCK_PLAYERS[5], // Joueur 5
    MOCK_PLAYERS[6], // Joueur 6
  ],
  GHI54321: [
    MOCK_PLAYERS[0], // Admin
    MOCK_PLAYERS[7], // Joueur 7
  ],
};
