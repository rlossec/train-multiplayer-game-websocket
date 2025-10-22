import React from "react";
import { LobbyCard } from "./LobbyCard";
import { LoadingSpinner } from "../commons/loader/LoadingSpinner";
import { ActionButton } from "../commons/base/ActionButton";
import type { Lobby } from "../../types";

interface LobbiesListProps {
  lobbies: Lobby[];
  loading: boolean;
  onJoinLobby: (lobbyCode: string) => void;
  onRefresh: () => void;
}

export const LobbiesList: React.FC<LobbiesListProps> = ({
  lobbies,
  loading,
  onJoinLobby,
  onRefresh,
}) => {
  return (
    <div className="bg-background rounded-lg shadow-md">
      <div className="bg-primary text-white px-6 py-4 rounded-t-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold flex items-center">
            <i className="fas fa-list mr-2"></i>Lobbies disponibles
          </h2>
          <ActionButton
            onClick={onRefresh}
            variant="secondary"
            size="sm"
            disabled={loading}
            loading={loading}
          >
            <i className="fas fa-sync-alt mr-2"></i>Actualiser
          </ActionButton>
        </div>
      </div>

      <div className="p-6">
        {loading ? (
          <LoadingSpinner message="Chargement des lobbies..." />
        ) : lobbies.length === 0 ? (
          <div className="text-center py-8">
            <i className="fas fa-inbox text-5xl text-text-light mb-4"></i>
            <h3 className="text-xl font-semibold text-text-light mb-2">
              Aucun lobby disponible
            </h3>
            <p className="text-text-light">
              Créez le premier lobby pour commencer à jouer !
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap -mx-2">
            {lobbies.map((lobby) => (
              <LobbyCard key={lobby.code} lobby={lobby} onJoin={onJoinLobby} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
