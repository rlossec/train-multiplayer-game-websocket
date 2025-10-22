// Types pour les événements WebSocket Socket.IO
// Ces types seront partagés entre le frontend et le backend

import type { User } from "./user";
import type { LobbyInfo } from "./lobby/lobby";
import type { Question } from "./question";
import type { Player } from "./lobby/player";

// ============================================================================
// ÉVÉNEMENTS D'ENTRÉE (Frontend → Backend)
// ============================================================================

export interface CreateLobbyEvent {
  lobbyName: string;
  ownerName: string;
  ownerColor: string;
  maxPlayers: number;
}

export interface JoinLobbyEvent {
  lobbyCode: string;
  playerName: string;
  playerColor: string;
}

export interface StartGameEvent {
  lobbyCode: string;
}

export interface SubmitAnswerEvent {
  lobbyCode: string;
  questionId: string;
  answer: string;
  buzzerTime: number;
}

export interface ValidateAnswerEvent {
  lobbyCode: string;
  playerId: string;
  isCorrect: boolean;
  points: number;
}

export interface NextQuestionEvent {
  lobbyCode: string;
}

export interface EndGameEvent {
  lobbyCode: string;
}

export interface LeaveLobbyEvent {
  lobbyCode: string;
}

// ============================================================================
// ÉVÉNEMENTS DE SORTIE (Backend → Frontend)
// ============================================================================

export interface LobbyCreatedEvent {
  lobbyCode: string;
  lobby: LobbyInfo;
  owner: User;
}

export interface LobbyJoinedEvent {
  lobby: LobbyInfo;
  player: User;
  players: User[];
}

export interface PlayerJoinedEvent {
  player: User;
  players: User[];
  lobby: LobbyInfo;
}

export interface PlayerLeftEvent {
  player: User;
  players: User[];
  lobby: LobbyInfo;
}

export interface GameStartedEvent {
  lobby: LobbyInfo;
  firstQuestion: Question;
  questionNumber: number;
  timeLimit: number;
}

export interface QuestionChangedEvent {
  question: Question;
  questionNumber: number;
  timeLimit: number;
  lobby: LobbyInfo;
}

export interface AnswerSubmittedEvent {
  player: User;
  answer: string;
  buzzerTime: number;
  position: number;
  lobby: LobbyInfo;
}

export interface AnswerValidatedEvent {
  player: User;
  isCorrect: boolean;
  points: number;
  totalScore: number;
  lobby: LobbyInfo;
}

export interface QuestionClosedEvent {
  correctAnswer: string;
  leaderboard: PlayerScore[];
  lobby: LobbyInfo;
}

export interface GameEndedEvent {
  finalLeaderboard: PlayerScore[];
  winner: User;
  lobby: LobbyInfo;
}

export interface LobbyStatusChangedEvent {
  lobby: LobbyInfo;
  previousStatus: LobbyStatus;
  newStatus: LobbyStatus;
}

// ============================================================================
// TYPES UTILITAIRES
// ============================================================================

export type LobbyStatus = "waiting" | "playing" | "finished";

export interface PlayerScore {
  player: User;
  score: number;
  position: number;
}

export interface WebSocketError {
  type:
    | "LOBBY_NOT_FOUND"
    | "LOBBY_FULL"
    | "INVALID_CODE"
    | "GAME_ALREADY_STARTED"
    | "QUESTION_NOT_FOUND"
    | "INVALID_ANSWER"
    | "GAME_NOT_STARTED"
    | "PERMISSION_DENIED"
    | "PLAYER_NOT_FOUND"
    | "INVALID_DATA"
    | "SERVER_ERROR";
  message: string;
  lobbyCode?: string;
  questionId?: string;
  playerId?: string;
}

// ============================================================================
// INTERFACES POUR LES ACKNOWLEDGMENTS
// ============================================================================

export interface SocketAcknowledgment<T = any> {
  success: boolean;
  data?: T;
  error?: WebSocketError;
}

// ============================================================================
// TYPES POUR LES ROOMS SOCKET.IO
// ============================================================================

export interface LobbyRoom {
  lobbyCode: string;
  players: Map<string, User>; // socketId -> User
  admin: string; // socketId de l'admin
  status: LobbyStatus;
  currentQuestion?: Question;
  questionNumber: number;
  buzzes: Map<string, AnswerSubmittedEvent>; // playerId -> Answer
  scores: Map<string, number>; // playerId -> score
}

// ============================================================================
// TYPES POUR LA GESTION DES CONNEXIONS
// ============================================================================

export interface SocketConnection {
  socketId: string;
  userId: string;
  lobbyCode?: string;
  isAdmin: boolean;
  connectedAt: Date;
  lastActivity: Date;
}

// ============================================================================
// TYPES POUR LES ÉVÉNEMENTS DE SYSTÈME
// ============================================================================

export interface ConnectionEvent {
  socketId: string;
  userId: string;
  timestamp: Date;
}

export interface DisconnectionEvent {
  socketId: string;
  userId: string;
  lobbyCode?: string;
  timestamp: Date;
}

export interface ReconnectionEvent {
  socketId: string;
  userId: string;
  lobbyCode?: string;
  timestamp: Date;
}

// ============================================================================
// TYPES POUR LES MÉTRIQUES ET MONITORING
// ============================================================================

export interface LobbyMetrics {
  lobbyCode: string;
  playerCount: number;
  averageResponseTime: number;
  questionsAnswered: number;
  gameDuration: number;
  createdAt: Date;
}

export interface PlayerMetrics {
  userId: string;
  lobbyCode: string;
  questionsAnswered: number;
  correctAnswers: number;
  averageResponseTime: number;
  totalScore: number;
  sessionDuration: number;
}
