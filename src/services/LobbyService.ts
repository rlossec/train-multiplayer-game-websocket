import type { Lobby, LobbyInfo, CreateLobbyForm } from "../types";

// Simulation de stockage en mémoire - utilise le stockage global
const getLobbiesStorage = (): Map<string, LobbyInfo> => {
  if (!(globalThis as any).lobbies) {
    (globalThis as any).lobbies = new Map();
  }
  return (globalThis as any).lobbies;
};

const lobbyCodes: Set<string> = new Set();

export class LobbyService {
  /**
   * Génère un code de lobby unique
   */
  private static generateLobbyCode(): string {
    let code: string;
    do {
      code = Math.random().toString(36).substring(2, 10).toUpperCase();
    } while (lobbyCodes.has(code));

    lobbyCodes.add(code);
    return code;
  }

  /**
   * Crée un nouveau lobby
   */
  static async createLobby(
    formData: CreateLobbyForm
  ): Promise<{ code: string; lobby: LobbyInfo }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const code = this.generateLobbyCode();
        const ownerPlayer = {
          name: formData.ownerName,
          color: formData.ownerColor,
          websocket_id: "",
        };

        const lobbyInfo: LobbyInfo = {
          code,
          name: formData.lobbyName,
          players: [ownerPlayer],
          max_players: formData.maxPlayers,
          current_players: 1,
          is_creator: true,
          admin_connected: true,
          game_started: false,
          question_closed: false,
        };

        getLobbiesStorage().set(code, lobbyInfo);
        resolve({ code, lobby: lobbyInfo });
      }, 1500);
    });
  }

  /**
   * Récupère les informations d'un lobby
   */
  static async getLobbyInfo(code: string): Promise<LobbyInfo | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = getLobbiesStorage().get(code);
        resolve(lobby || null);
      }, 1000);
    });
  }

  /**
   * Récupère la liste des lobbies publics
   */
  static async getPublicLobbies(): Promise<Lobby[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const allLobbies = Array.from(getLobbiesStorage().values());
        console.log("🔍 Tous les lobbies dans le stockage:", allLobbies);

        const publicLobbies: Lobby[] = allLobbies
          // Temporairement désactiver le filtrage pour debug
          // .filter(
          //   (lobby) =>
          //     !lobby.game_started && lobby.current_players < lobby.max_players
          // )
          .map((lobby) => ({
            code: lobby.code,
            name: lobby.name,
            current_players: lobby.current_players,
            max_players: lobby.max_players,
            admin_ready: lobby.admin_connected,
          }));

        console.log("📋 Lobbies publics filtrés:", publicLobbies);
        resolve(publicLobbies);
      }, 1000);
    });
  }

  /**
   * Vérifie si un lobby existe
   */
  static async lobbyExists(code: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getLobbiesStorage().has(code));
      }, 500);
    });
  }

  /**
   * Met à jour les informations d'un lobby
   */
  static async updateLobby(
    code: string,
    updates: Partial<LobbyInfo>
  ): Promise<LobbyInfo | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = getLobbiesStorage().get(code);
        if (!lobby) {
          resolve(null);
          return;
        }

        const updatedLobby = { ...lobby, ...updates };
        getLobbiesStorage().set(code, updatedLobby);
        resolve(updatedLobby);
      }, 300);
    });
  }

  /**
   * Supprime un lobby
   */
  static async deleteLobby(code: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const deleted = getLobbiesStorage().delete(code);
        if (deleted) {
          lobbyCodes.delete(code);
        }
        resolve(deleted);
      }, 500);
    });
  }

  /**
   * Simulation d'événements WebSocket pour les lobbies
   */
  static simulateLobbyEvents(
    code: string,
    callback: (event: { type: string; player?: any; lobby?: LobbyInfo }) => void
  ): () => void {
    const lobby = getLobbiesStorage().get(code);
    if (!lobby) return () => {};

    // Simulation d'événements périodiques
    const interval = setInterval(() => {
      // Simulation d'un joueur qui rejoint
      if (Math.random() < 0.1 && lobby.current_players < lobby.max_players) {
        const newPlayer = {
          name: `Joueur ${lobby.current_players + 1}`,
          color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
          score: 0,
          is_creator: false,
          is_admin: false,
        };

        lobby.players.push(newPlayer);
        lobby.current_players++;

        callback({
          type: "player_joined",
          player: newPlayer,
          lobby: lobby,
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }
}
