import React from "react";
import type { LobbyInfo } from "../../types";

interface LobbyHeaderProps {
  lobbyInfo: LobbyInfo;
  lobbyCode: string;
  isCreator: boolean;
  onCopyCode: () => void;
}

export const LobbyHeader: React.FC<LobbyHeaderProps> = ({
  lobbyInfo,
  lobbyCode,
  isCreator,
  onCopyCode,
}) => {
  return (
    <div className="bg-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-3xl font-bold text-white mb-3">
              <i className="fas fa-gamepad mr-3"></i>
              {lobbyInfo.name}
            </h1>
            <div className="flex items-center text-white">
              <i className="fas fa-key mr-2"></i>
              <span className="font-mono text-xl bg-white bg-opacity-20 px-4 py-2 rounded-lg text-white">
                {lobbyCode}
              </span>
              <button
                className="ml-3 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-all"
                onClick={onCopyCode}
                title="Copier le code"
              >
                <i className="fas fa-copy"></i>
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg">
              <i className="fas fa-users mr-2"></i>
              <span className="font-semibold">
                {lobbyInfo.current_players}/{lobbyInfo.max_players}
              </span>
            </div>
            {isCreator && (
              <div className="bg-success bg-opacity-20 text-white px-3 py-2 rounded-lg">
                <i className="fas fa-crown mr-1"></i>
                <span className="text-sm font-medium">Admin</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
