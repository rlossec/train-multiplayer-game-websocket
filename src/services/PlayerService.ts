import type { Player, Buzz } from "../types";

export class PlayerService {
  /**
   * Ajoute un joueur à un lobby
   */
  static async addPlayerToLobby(
    lobbyCode: string,
    playerName: string,
    playerColor: string
  ): Promise<{ success: boolean; player?: Player; error?: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulation de vérification du lobby
        const lobby = this.getLobbyFromStorage(lobbyCode);
        if (!lobby) {
          resolve({ success: false, error: "Lobby introuvable" });
          return;
        }

        if (lobby.current_players >= lobby.max_players) {
          resolve({ success: false, error: "Lobby complet" });
          return;
        }

        if (lobby.game_started) {
          resolve({ success: false, error: "Partie déjà commencée" });
          return;
        }

        const newPlayer: Player = {
          name: playerName,
          color: playerColor,
          score: 0,
          is_creator: false,
          is_admin: false,
        };

        lobby.players.push(newPlayer);
        lobby.current_players++;
        this.updateLobbyInStorage(lobbyCode, lobby);

        resolve({ success: true, player: newPlayer });
      }, 1000);
    });
  }

  /**
   * Supprime un joueur d'un lobby
   */
  static async removePlayerFromLobby(
    lobbyCode: string,
    playerName: string
  ): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = this.getLobbyFromStorage(lobbyCode);
        if (!lobby) {
          resolve(false);
          return;
        }

        const playerIndex = lobby.players.findIndex(
          (p) => p.name === playerName
        );
        if (playerIndex === -1) {
          resolve(false);
          return;
        }

        lobby.players.splice(playerIndex, 1);
        lobby.current_players--;
        this.updateLobbyInStorage(lobbyCode, lobby);

        resolve(true);
      }, 500);
    });
  }

  /**
   * Met à jour le score d'un joueur
   */
  static async updatePlayerScore(
    lobbyCode: string,
    playerName: string,
    points: number
  ): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = this.getLobbyFromStorage(lobbyCode);
        if (!lobby) {
          resolve(false);
          return;
        }

        const player = lobby.players.find((p: Player) => p.name === playerName);
        if (!player) {
          resolve(false);
          return;
        }

        player.score += points;
        this.updateLobbyInStorage(lobbyCode, lobby);

        resolve(true);
      }, 300);
    });
  }

  /**
   * Soumet une réponse (buzz) d'un joueur
   */
  static async submitAnswer(
    lobbyCode: string,
    playerName: string,
    answer: string,
    timeSinceStart: number
  ): Promise<Buzz> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = this.getLobbyFromStorage(lobbyCode);
        if (!lobby) {
          throw new Error("Lobby introuvable");
        }

        const player = lobby.players.find((p: Player) => p.name === playerName);
        if (!player) {
          throw new Error("Joueur introuvable");
        }

        const buzz: Buzz = {
          name: player.name,
          color: player.color,
          answer: answer,
          time_since_start: timeSinceStart,
          points: 0,
          position: 1, // Sera calculé côté frontend
        };

        resolve(buzz);
      }, 500);
    });
  }

  /**
   * Valide une réponse et attribue les points
   */
  static async validateAnswer(
    lobbyCode: string,
    buzz: Buzz,
    points: number
  ): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lobby = this.getLobbyFromStorage(lobbyCode);
        if (!lobby) {
          resolve(false);
          return;
        }

        const player = lobby.players.find((p: Player) => p.name === buzz.name);
        if (!player) {
          resolve(false);
          return;
        }

        player.score += points;
        this.updateLobbyInStorage(lobbyCode, lobby);

        resolve(true);
      }, 300);
    });
  }

  /**
   * Simulation d'événements WebSocket pour les joueurs
   */
  static simulatePlayerEvents(
    lobbyCode: string,
    callback: (event: { type: string; player?: Player; lobby?: any }) => void
  ): () => void {
    const lobby = this.getLobbyFromStorage(lobbyCode);
    if (!lobby) return () => {};

    // Simulation d'événements périodiques
    const interval = setInterval(() => {
      // Simulation d'un joueur qui quitte
      if (Math.random() < 0.05 && lobby.players.length > 1) {
        const randomPlayer =
          lobby.players[Math.floor(Math.random() * lobby.players.length)];
        if (!randomPlayer.is_creator) {
          const playerIndex = lobby.players.findIndex(
            (p: Player) => p.name === randomPlayer.name
          );
          lobby.players.splice(playerIndex, 1);
          lobby.current_players--;
          this.updateLobbyInStorage(lobbyCode, lobby);

          callback({
            type: "player_left",
            player: randomPlayer,
            lobby: lobby,
          });
        }
      }
    }, 15000);

    return () => clearInterval(interval);
  }

  // Méthodes utilitaires pour accéder au stockage simulé
  private static getLobbyFromStorage(code: string): any {
    // Dans un vrai projet, ceci ferait appel à l'API
    // Pour la simulation, on utilise le même stockage que LobbyService
    return (globalThis as any).lobbies?.get(code);
  }

  private static updateLobbyInStorage(code: string, lobby: any): void {
    // Dans un vrai projet, ceci ferait appel à l'API
    (globalThis as any).lobbies?.set(code, lobby);
  }
}
