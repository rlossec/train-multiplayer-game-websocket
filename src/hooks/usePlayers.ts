import { useState, useEffect, useCallback } from "react";
import { PlayerService } from "../services/PlayerService";
import { WebSocketService } from "../services/WebSocketService";
import type { Player } from "../types/lobby/player";
import type { Buzz } from "../types/lobby/buzz";
import type {
  PlayerJoinedEvent,
  PlayerLeftEvent,
  AnswerValidatedEvent,
} from "../types/websocket";

export interface UsePlayersReturn {
  players: Player[];
  loading: boolean;
  error: string | null;
  addPlayer: (playerName: string, playerColor: string) => Promise<boolean>;
  removePlayer: (playerName: string) => Promise<boolean>;
  updatePlayerScore: (playerName: string, points: number) => Promise<boolean>;
  submitAnswer: (
    answer: string,
    timeSinceStart: number
  ) => Promise<Buzz | null>;
  validateAnswer: (buzz: Buzz, points: number) => Promise<boolean>;
}

/**
 * Hook pour gérer les joueurs d'un lobby
 */
export const usePlayers = (lobbyCode: string | undefined): UsePlayersReturn => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPlayers = useCallback(async () => {
    if (!lobbyCode) return;

    try {
      setLoading(true);
      setError(null);

      // Dans un vrai projet, on ferait un appel API pour récupérer les joueurs
      // Pour la simulation, on utilise les données du lobby
      const lobbyInfo = await import("../services/LobbyService").then(
        (module) => module.LobbyService.getLobbyInfo(lobbyCode)
      );

      if (lobbyInfo) {
        setPlayers(lobbyInfo.players);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors du chargement des joueurs"
      );
    } finally {
      setLoading(false);
    }
  }, [lobbyCode]);

  const addPlayer = useCallback(
    async (playerName: string, playerColor: string): Promise<boolean> => {
      if (!lobbyCode) return false;

      try {
        setError(null);
        const result = await PlayerService.addPlayerToLobby(
          lobbyCode,
          playerName,
          playerColor
        );

        if (result.success && result.player) {
          setPlayers((prev) => [...prev, result.player!]);
          return true;
        } else {
          setError(result.error || "Erreur lors de l'ajout du joueur");
          return false;
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de l'ajout du joueur"
        );
        return false;
      }
    },
    [lobbyCode]
  );

  const removePlayer = useCallback(
    async (playerName: string): Promise<boolean> => {
      if (!lobbyCode) return false;

      try {
        setError(null);
        const success = await PlayerService.removePlayerFromLobby(
          lobbyCode,
          playerName
        );

        if (success) {
          setPlayers((prev) => prev.filter((p) => p.user?.id !== playerName));
        }

        return success;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la suppression du joueur"
        );
        return false;
      }
    },
    [lobbyCode]
  );

  const updatePlayerScore = useCallback(
    async (playerName: string, points: number): Promise<boolean> => {
      if (!lobbyCode) return false;

      try {
        setError(null);
        const success = await PlayerService.updatePlayerScore(
          lobbyCode,
          playerName,
          points
        );

        if (success) {
          setPlayers((prev) =>
            prev.map((p) =>
              p.user?.id === playerName ? { ...p, score: p.score + points } : p
            )
          );
        }

        return success;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la mise à jour du score"
        );
        return false;
      }
    },
    [lobbyCode]
  );

  const submitAnswer = useCallback(
    async (answer: string, timeSinceStart: number): Promise<Buzz | null> => {
      if (!lobbyCode) return null;

      try {
        setError(null);
        // Pour la simulation, on utilise le premier joueur disponible
        const currentPlayer = players[0];
        if (!currentPlayer) {
          setError("Aucun joueur trouvé");
          return null;
        }

        const buzz = await PlayerService.submitAnswer(
          lobbyCode,
          currentPlayer.user?.id,
          answer,
          timeSinceStart
        );
        return buzz;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de l'envoi de la réponse"
        );
        return null;
      }
    },
    [lobbyCode, players]
  );

  const validateAnswer = useCallback(
    async (buzz: Buzz, points: number): Promise<boolean> => {
      if (!lobbyCode) return false;

      try {
        setError(null);
        const success = await PlayerService.validateAnswer(
          lobbyCode,
          buzz,
          points
        );

        if (success) {
          setPlayers((prev) =>
            prev.map((p) =>
              p.user?.id === buzz.user?.id
                ? { ...p, score: p.score + points }
                : p
            )
          );
        }

        return success;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la validation de la réponse"
        );
        return false;
      }
    },
    [lobbyCode]
  );

  // Écouter les événements WebSocket pour les joueurs
  useEffect(() => {
    if (!lobbyCode) return;

    // Écouter les événements WebSocket
    const handlePlayerJoined = (data: PlayerJoinedEvent) => {
      console.log("Joueur rejoint:", data);
      if (data.player) {
        setPlayers((prev) => [...prev, data.player]);
      }
    };

    const handlePlayerLeft = (data: PlayerLeftEvent) => {
      console.log("Joueur parti:", data);
      if (data.player) {
        setPlayers((prev) =>
          prev.filter((p) => p.user?.id !== data.player?.id)
        );
      }
    };

    const handleAnswerValidated = (data: AnswerValidatedEvent) => {
      console.log("Réponse validée:", data);
      if (data.player && data.isCorrect) {
        setPlayers((prev) =>
          prev.map((p) =>
            p.user?.id === data.player?.id
              ? {
                  ...p,
                  score: p.score + data.points,
                }
              : p
          )
        );
      }
    };

    // Ajouter les écouteurs d'événements
    WebSocketService.addEventListener("player_joined", handlePlayerJoined);
    WebSocketService.addEventListener("player_left", handlePlayerLeft);
    WebSocketService.addEventListener(
      "answer_validated",
      handleAnswerValidated
    );

    return () => {
      // Supprimer les écouteurs d'événements
      WebSocketService.removeEventListener("player_joined", handlePlayerJoined);
      WebSocketService.removeEventListener("player_left", handlePlayerLeft);
      WebSocketService.removeEventListener(
        "answer_validated",
        handleAnswerValidated
      );
    };
  }, [lobbyCode]);

  // Chargement initial
  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  return {
    players,
    loading,
    error,
    addPlayer,
    removePlayer,
    updatePlayerScore,
    submitAnswer,
    validateAnswer,
  };
};
