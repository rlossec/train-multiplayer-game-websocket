// Configuration globale pour la simulation
// Ce fichier initialise le stockage en mémoire pour les services

import { MOCK_LOBBIES, PLAYERS_BY_LOBBY } from "../data";

// Stockage global des lobbies (simulation)
(globalThis as any).lobbies = new Map();

// Configuration des couleurs par défaut
export const DEFAULT_CONFIG = {
  colors: [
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
  ],
  maxPlayers: 12,
  minPlayers: 2,
  questionTimeLimit: 30, // secondes
  lobbyCodeLength: 8,
};

// Fonction pour initialiser la simulation
export const initializeSimulation = () => {
  console.log("🎮 Initialisation de la simulation du jeu de quiz");

  // Créer des lobbies complets avec leurs joueurs
  const testLobbies = MOCK_LOBBIES.map((lobby) => {
    const players = PLAYERS_BY_LOBBY[lobby.code] || [];
    return {
      code: lobby.code,
      name: lobby.name,
      players: players,
      max_players: lobby.max_players,
      current_players: players.length,
      is_creator: true,
      admin_connected: lobby.admin_ready,
      game_started: false,
      question_closed: false,
    };
  });

  testLobbies.forEach((lobby) => {
    (globalThis as any).lobbies.set(lobby.code, lobby);
  });

  console.log(`✅ ${testLobbies.length} lobbies de test créés`);
  console.log("📊 Stockage des lobbies:", (globalThis as any).lobbies);
};

// Fonction pour nettoyer la simulation
export const cleanupSimulation = () => {
  (globalThis as any).lobbies.clear();
  console.log("🧹 Simulation nettoyée");
};
