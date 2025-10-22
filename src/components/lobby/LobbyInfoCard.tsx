import React from "react";

interface LobbyInfoCardProps {
  lobbyInfo: {
    name: string;
    current_players: number;
    max_players: number;
  };
}

export const LobbyInfoCard: React.FC<LobbyInfoCardProps> = ({ lobbyInfo }) => {
  return (
    <div className="bg-primary-light border border-primary rounded-lg p-4 mb-6">
      <h6 className="text-primary font-semibold text-lg mb-3">
        <i className="fas fa-info-circle mr-2"></i>Informations du lobby
      </h6>
      <div className="space-y-2">
        <p className="text-text">
          <strong>Nom:</strong> {lobbyInfo.name}
        </p>
        <p className="text-text">
          <strong>Joueurs:</strong> {lobbyInfo.current_players}/
          {lobbyInfo.max_players}
        </p>
      </div>
    </div>
  );
};
