import { io, Socket } from "socket.io-client";
import type {
  CreateLobbyEvent,
  JoinLobbyEvent,
  StartGameEvent,
  SubmitAnswerEvent,
  ValidateAnswerEvent,
  NextQuestionEvent,
  EndGameEvent,
  LeaveLobbyEvent,
  LobbyCreatedEvent,
  LobbyJoinedEvent,
  PlayerJoinedEvent,
  PlayerLeftEvent,
  GameStartedEvent,
  QuestionChangedEvent,
  AnswerSubmittedEvent,
  AnswerValidatedEvent,
  QuestionClosedEvent,
  GameEndedEvent,
  LobbyStatusChangedEvent,
  WebSocketError,
  SocketAcknowledgment,
} from "../types/websocket";

// Configuration Socket.IO
const SOCKET_CONFIG = {
  namespace: "/game",
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  timeout: 20000,
};

export interface WebSocketConnection {
  isConnected: boolean;
  socketId?: string;
  lobbyCode?: string;
  isAdmin: boolean;
}

export class WebSocketService {
  private static socket: Socket | null = null;
  private static connectionState: WebSocketConnection = {
    isConnected: false,
    isAdmin: false,
  };
  private static eventListeners: Map<string, ((data: any) => void)[]> =
    new Map();

  /**
   * Initialise la connexion Socket.IO
   */
  static connect(serverUrl: string = "http://localhost:3001"): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.socket = io(`${serverUrl}${SOCKET_CONFIG.namespace}`, {
          autoConnect: false,
          reconnection: SOCKET_CONFIG.reconnection,
          reconnectionAttempts: SOCKET_CONFIG.reconnectionAttempts,
          reconnectionDelay: SOCKET_CONFIG.reconnectionDelay,
          timeout: SOCKET_CONFIG.timeout,
        });

        // Événements de connexion
        this.socket.on("connect", () => {
          console.log("🔌 Connecté au serveur WebSocket");
          this.connectionState.isConnected = true;
          this.connectionState.socketId = this.socket?.id;
          this.emit("connection_changed", this.connectionState);
          resolve();
        });

        this.socket.on("disconnect", (reason) => {
          console.log("🔌 Déconnecté du serveur WebSocket:", reason);
          this.connectionState.isConnected = false;
          this.connectionState.socketId = undefined;
          this.emit("connection_changed", this.connectionState);
        });

        this.socket.on("connect_error", (error) => {
          console.error("❌ Erreur de connexion WebSocket:", error);
          reject(error);
        });

        // Événements de lobby
        this.setupLobbyEventListeners();

        // Événements de jeu
        this.setupGameEventListeners();

        // Événements d'erreur
        this.socket.on("error", (error: WebSocketError) => {
          console.error("❌ Erreur WebSocket:", error);
          this.emit("error", error);
        });

        // Connexion
        this.socket.connect();
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Déconnecte du serveur
   */
  static disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connectionState = {
        isConnected: false,
        isAdmin: false,
      };
    }
  }

  /**
   * Configure les écouteurs d'événements de lobby
   */
  private static setupLobbyEventListeners(): void {
    if (!this.socket) return;

    this.socket.on("lobby_created", (data: LobbyCreatedEvent) => {
      console.log("🏠 Lobby créé:", data);
      this.connectionState.lobbyCode = data.lobbyCode;
      this.connectionState.isAdmin = true;
      this.emit("lobby_created", data);
    });

    this.socket.on("lobby_joined", (data: LobbyJoinedEvent) => {
      console.log("🚪 Lobby rejoint:", data);
      this.connectionState.lobbyCode = data.lobby.code;
      this.connectionState.isAdmin = false;
      this.emit("lobby_joined", data);
    });

    this.socket.on("player_joined", (data: PlayerJoinedEvent) => {
      console.log("👤 Joueur rejoint:", data);
      this.emit("player_joined", data);
    });

    this.socket.on("player_left", (data: PlayerLeftEvent) => {
      console.log("👋 Joueur parti:", data);
      this.emit("player_left", data);
    });

    this.socket.on("lobby_status_changed", (data: LobbyStatusChangedEvent) => {
      console.log("🔄 Statut lobby changé:", data);
      this.emit("lobby_status_changed", data);
    });
  }

  /**
   * Configure les écouteurs d'événements de jeu
   */
  private static setupGameEventListeners(): void {
    if (!this.socket) return;

    this.socket.on("game_started", (data: GameStartedEvent) => {
      console.log("🎮 Jeu démarré:", data);
      this.emit("game_started", data);
    });

    this.socket.on("question_changed", (data: QuestionChangedEvent) => {
      console.log("❓ Question changée:", data);
      this.emit("question_changed", data);
    });

    this.socket.on("answer_submitted", (data: AnswerSubmittedEvent) => {
      console.log("📝 Réponse soumise:", data);
      this.emit("answer_submitted", data);
    });

    this.socket.on("answer_validated", (data: AnswerValidatedEvent) => {
      console.log("✅ Réponse validée:", data);
      this.emit("answer_validated", data);
    });

    this.socket.on("question_closed", (data: QuestionClosedEvent) => {
      console.log("🔒 Question fermée:", data);
      this.emit("question_closed", data);
    });

    this.socket.on("game_ended", (data: GameEndedEvent) => {
      console.log("🏁 Jeu terminé:", data);
      this.emit("game_ended", data);
    });
  }

  // ============================================================================
  // MÉTHODES POUR LES ÉVÉNEMENTS D'ENTRÉE
  // ============================================================================

  /**
   * Crée un nouveau lobby
   */
  static async createLobby(
    data: CreateLobbyEvent
  ): Promise<SocketAcknowledgment<LobbyCreatedEvent>> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "create_lobby",
        data,
        (response: SocketAcknowledgment<LobbyCreatedEvent>) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Rejoint un lobby existant
   */
  static async joinLobby(
    data: JoinLobbyEvent
  ): Promise<SocketAcknowledgment<LobbyJoinedEvent>> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "join_lobby",
        data,
        (response: SocketAcknowledgment<LobbyJoinedEvent>) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Démarre le jeu (admin seulement)
   */
  static async startGame(data: StartGameEvent): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit("start_game", data, (response: SocketAcknowledgment) => {
        resolve(response);
      });
    });
  }

  /**
   * Soumet une réponse
   */
  static async submitAnswer(
    data: SubmitAnswerEvent
  ): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "submit_answer",
        data,
        (response: SocketAcknowledgment) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Valide une réponse (admin seulement)
   */
  static async validateAnswer(
    data: ValidateAnswerEvent
  ): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "validate_answer",
        data,
        (response: SocketAcknowledgment) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Passe à la question suivante (admin seulement)
   */
  static async nextQuestion(
    data: NextQuestionEvent
  ): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "next_question",
        data,
        (response: SocketAcknowledgment) => {
          resolve(response);
        }
      );
    });
  }

  /**
   * Termine le jeu (admin seulement)
   */
  static async endGame(data: EndGameEvent): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit("end_game", data, (response: SocketAcknowledgment) => {
        resolve(response);
      });
    });
  }

  /**
   * Quitte le lobby
   */
  static async leaveLobby(
    data: LeaveLobbyEvent
  ): Promise<SocketAcknowledgment> {
    return new Promise((resolve) => {
      if (!this.socket) {
        resolve({
          success: false,
          error: {
            type: "SERVER_ERROR",
            message: "Socket non connecté",
          },
        });
        return;
      }

      this.socket.emit(
        "leave_lobby",
        data,
        (response: SocketAcknowledgment) => {
          resolve(response);
        }
      );
    });
  }

  // ============================================================================
  // MÉTHODES POUR LA GESTION DES ÉVÉNEMENTS
  // ============================================================================

  /**
   * Ajoute un écouteur d'événement
   */
  static addEventListener(event: string, callback: (data: any) => void): void {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(callback);
  }

  /**
   * Supprime un écouteur d'événement
   */
  static removeEventListener(
    event: string,
    callback: (data: any) => void
  ): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  /**
   * Émet un événement interne
   */
  private static emit(event: string, data: any): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach((callback) => callback(data));
    }
  }

  // ============================================================================
  // MÉTHODES UTILITAIRES
  // ============================================================================

  /**
   * Retourne l'état de la connexion
   */
  static getConnectionState(): WebSocketConnection {
    return { ...this.connectionState };
  }

  /**
   * Vérifie si le socket est connecté
   */
  static isConnected(): boolean {
    return this.connectionState.isConnected && this.socket?.connected === true;
  }

  /**
   * Retourne l'ID du socket
   */
  static getSocketId(): string | undefined {
    return this.connectionState.socketId;
  }

  /**
   * Retourne le code du lobby actuel
   */
  static getCurrentLobbyCode(): string | undefined {
    return this.connectionState.lobbyCode;
  }

  /**
   * Vérifie si l'utilisateur actuel est admin
   */
  static isAdmin(): boolean {
    return this.connectionState.isAdmin;
  }
}
