import type { User } from "../user";
import type { Player as Player } from "./player";

export interface Lobby {
  code: string;
  name: string;
  users: User[];
  status: "waiting" | "playing" | "finished";
  current_players: number;
  max_players: number;
  owner: User;
}

export interface LobbyInfo {
  code: string;
  name: string;
  players: Player[];
  max_players: number;
  current_players: number;
  is_creator: boolean;
  admin_connected: boolean;
  game_started: boolean;
  question_closed: boolean;
}

export interface LobbyInfoFromUrl {
  name: string;
  current_players: number;
  max_players: number;
}

export interface CreateLobbyForm {
  lobbyName: string;
  ownerName: string;
  ownerColor: string;
  maxPlayers: number;
}

export interface JoinLobbyForm {
  lobbyCode: string;
  playerName: string;
  playerColor: string;
}
