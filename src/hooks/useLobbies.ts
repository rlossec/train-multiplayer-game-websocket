import { useState, useEffect, useCallback } from "react";
import { LobbyService } from "../services/LobbyService";
import type { Lobby, LobbyInfo, CreateLobbyForm } from "../types";

export interface UseLobbiesReturn {
  lobbies: Lobby[];
  loading: boolean;
  error: string | null;
  refreshLobbies: () => Promise<void>;
  createLobby: (
    formData: CreateLobbyForm
  ) => Promise<{ code: string; lobby: LobbyInfo } | null>;
}

/**
 * Hook pour gérer la liste des lobbies publics
 */
export const useLobbies = (): UseLobbiesReturn => {
  const [lobbies, setLobbies] = useState<Lobby[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLobbies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const lobbiesData = await LobbyService.getPublicLobbies();
      setLobbies(lobbiesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors du chargement des lobbies"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshLobbies = useCallback(async () => {
    await fetchLobbies();
  }, [fetchLobbies]);

  const createLobby = useCallback(
    async (formData: CreateLobbyForm) => {
      try {
        setError(null);
        const result = await LobbyService.createLobby(formData);
        // Rafraîchir la liste après création
        await fetchLobbies();
        return result;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la création du lobby"
        );
        return null;
      }
    },
    [fetchLobbies]
  );

  useEffect(() => {
    fetchLobbies();
  }, [fetchLobbies]);

  return {
    lobbies,
    loading,
    error,
    refreshLobbies,
    createLobby,
  };
};
