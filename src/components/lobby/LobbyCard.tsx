import React from "react";
import type { LobbyInfo } from "../../types/lobby/lobby";

export interface LobbyCardProps {
  lobby: LobbyInfo;
  onJoin: (lobbyCode: string) => void;
}

export const LobbyCard: React.FC<LobbyCardProps> = ({ lobby, onJoin }) => {
  const fillPercentage = (lobby.current_players / lobby.max_players) * 100;

  return (
    <div className="w-full md:w-1/2 mb-4 px-2">
      <div className="bg-background border-l-4 border-primary rounded-lg shadow-md h-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h6 className="text-lg font-semibold text-text flex items-center">
              <i className="fas fa-gamepad mr-2 text-primary"></i>
              {lobby.name}
            </h6>
            <div className="flex space-x-2">
              <span className="bg-text-light text-background text-xs font-medium px-2 py-1 rounded-full">
                {lobby.code}
              </span>
              {lobby.admin_connected ? (
                <span className="bg-success text-white text-xs font-medium px-2 py-1 rounded-full">
                  Admin prêt
                </span>
              ) : (
                <span className="bg-warning text-white text-xs font-medium px-2 py-1 rounded-full">
                  En attente admin
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-text-light mb-4">
            <i className="fas fa-users mr-1"></i>
            {lobby.current_players}/{lobby.max_players} joueurs
          </p>

          <div className="w-full bg-border rounded-full h-1.5 mb-4">
            <div
              className="bg-primary h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>

          <button
            className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
            onClick={() => onJoin(lobby.code)}
          >
            <i className="fas fa-sign-in-alt mr-1"></i>
            Rejoindre
          </button>
        </div>
      </div>
    </div>
  );
};
