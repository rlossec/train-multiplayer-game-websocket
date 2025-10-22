import type { Lobby } from "../types/lobby/lobby";
import type { User } from "../types/user";

// Utilisateurs pour les lobbies
const LOBBY_USERS: User[] = [
  {
    id: "admin-1",
    name: "Admin Quiz",
    color: "#3b82f6",
    websocket_id: "ws-admin-1",
  },
  {
    id: "admin-2",
    name: "Admin Geo",
    color: "#f59e0b",
    websocket_id: "ws-admin-2",
  },
  {
    id: "admin-3",
    name: "Admin Culture",
    color: "#8b5cf6",
    websocket_id: "ws-admin-3",
  },
  {
    id: "admin-4",
    name: "Admin Sciences",
    color: "#06b6d4",
    websocket_id: "ws-admin-4",
  },
  {
    id: "admin-5",
    name: "Admin Histoire",
    color: "#10b981",
    websocket_id: "ws-admin-5",
  },
  {
    id: "admin-6",
    name: "Admin Sport",
    color: "#ef4444",
    websocket_id: "ws-admin-6",
  },
];

// Données de simulation pour les lobbies publics
export const MOCK_LOBBIES: Lobby[] = [
  {
    code: "ABC12345",
    name: "Quiz du Weekend",
    users: [LOBBY_USERS[0]],
    current_players: 3,
    max_players: 6,
    owner: LOBBY_USERS[0],
  },
  {
    code: "XYZ67890",
    name: "Quiz Géographie",
    users: [LOBBY_USERS[1]],
    current_players: 1,
    max_players: 4,
    owner: LOBBY_USERS[1],
  },
  {
    code: "DEF98765",
    name: "Quiz Culture Générale",
    users: [LOBBY_USERS[2]],
    current_players: 5,
    max_players: 8,
    owner: LOBBY_USERS[2],
  },
  {
    code: "GHI54321",
    name: "Quiz Sciences",
    users: [LOBBY_USERS[3]],
    current_players: 2,
    max_players: 6,
    owner: LOBBY_USERS[3],
  },
  {
    code: "JKL98765",
    name: "Quiz Histoire",
    users: [LOBBY_USERS[4]],
    current_players: 4,
    max_players: 6,
    owner: LOBBY_USERS[4],
  },
  {
    code: "MNO45678",
    name: "Quiz Sport",
    users: [LOBBY_USERS[5]],
    current_players: 1,
    max_players: 4,
    owner: LOBBY_USERS[5],
  },
];
