import { useState, useEffect, useCallback } from "react";
import { LobbyService } from "../services/LobbyService";
import { WebSocketService } from "../services/WebSocketService";
import type { LobbyInfo } from "../types/lobby/lobby";
import type {
  PlayerJoinedEvent,
  PlayerLeftEvent,
  GameStartedEvent,
  GameEndedEvent,
  SocketConnection,
} from "../types/websocket";

export interface UseLobbyReturn {
  lobby: LobbyInfo | null;
  loading: boolean;
  error: string | null;
  isConnected: boolean;
  refreshLobby: () => Promise<void>;
  updateLobby: (updates: Partial<LobbyInfo>) => Promise<void>;
  deleteLobby: () => Promise<boolean>;
}

/**
 * Hook pour gérer les informations d'un lobby spécifique
 */
export const useLobby = (lobbyCode: string | undefined): UseLobbyReturn => {
  const [lobby, setLobby] = useState<LobbyInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  const fetchLobby = useCallback(async () => {
    if (!lobbyCode) return;

    try {
      setLoading(true);
      setError(null);

      const lobbyData = await LobbyService.getLobbyInfo(lobbyCode);
      if (!lobbyData) {
        setError("Lobby introuvable");
        return;
      }

      setLobby(lobbyData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors du chargement du lobby"
      );
    } finally {
      setLoading(false);
    }
  }, [lobbyCode]);

  const refreshLobby = useCallback(async () => {
    await fetchLobby();
  }, [fetchLobby]);

  const updateLobby = useCallback(
    async (updates: Partial<LobbyInfo>) => {
      if (!lobbyCode) return;

      try {
        setError(null);
        const updatedLobby = await LobbyService.updateLobby(lobbyCode, updates);
        if (updatedLobby) {
          setLobby(updatedLobby);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la mise à jour du lobby"
        );
      }
    },
    [lobbyCode]
  );

  const deleteLobby = useCallback(async (): Promise<boolean> => {
    if (!lobbyCode) return false;

    try {
      setError(null);
      const success = await LobbyService.deleteLobby(lobbyCode);
      if (success) {
        setLobby(null);
        setIsConnected(false);
      }
      return success;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de la suppression du lobby"
      );
      return false;
    }
  }, [lobbyCode]);

  // Connexion WebSocket
  useEffect(() => {
    if (!lobbyCode) return;

    // Vérifier l'état de connexion
    setIsConnected(WebSocketService.isConnected());

    // Écouter les événements WebSocket
    const handlePlayerJoined = (data: PlayerJoinedEvent) => {
      console.log("Joueur rejoint:", data);
      fetchLobby();
    };

    const handlePlayerLeft = (data: PlayerLeftEvent) => {
      console.log("Joueur parti:", data);
      fetchLobby();
    };

    const handleGameStarted = (data: GameStartedEvent) => {
      console.log("Jeu démarré:", data);
      if (lobby) {
        setLobby({ ...lobby, game_started: true });
      }
    };

    const handleGameEnded = (data: GameEndedEvent) => {
      console.log("Jeu terminé:", data);
      if (lobby) {
        setLobby({ ...lobby, game_started: false });
      }
    };

    const handleConnectionChanged = (connectionState: SocketConnection) => {
      setIsConnected(connectionState.isConnected);
    };

    // Ajouter les écouteurs d'événements
    WebSocketService.addEventListener("player_joined", handlePlayerJoined);
    WebSocketService.addEventListener("player_left", handlePlayerLeft);
    WebSocketService.addEventListener("game_started", handleGameStarted);
    WebSocketService.addEventListener("game_ended", handleGameEnded);
    WebSocketService.addEventListener(
      "connection_changed",
      handleConnectionChanged
    );

    return () => {
      // Supprimer les écouteurs d'événements
      WebSocketService.removeEventListener("player_joined", handlePlayerJoined);
      WebSocketService.removeEventListener("player_left", handlePlayerLeft);
      WebSocketService.removeEventListener("game_started", handleGameStarted);
      WebSocketService.removeEventListener("game_ended", handleGameEnded);
      WebSocketService.removeEventListener(
        "connection_changed",
        handleConnectionChanged
      );
    };
  }, [lobbyCode, lobby, fetchLobby]);

  // Chargement initial
  useEffect(() => {
    fetchLobby();
  }, [fetchLobby]);

  return {
    lobby,
    loading,
    error,
    isConnected,
    refreshLobby,
    updateLobby,
    deleteLobby,
  };
};
