import React from "react";
import type { Player } from "../../types/lobby/player";

export interface PlayerItemProps {
  player: Player;
  isCurrentPlayer?: boolean;
  isAdmin?: boolean;
}

export const PlayerItem: React.FC<PlayerItemProps> = ({
  player,
  isCurrentPlayer = false,
  isAdmin = false,
}) => {
  const bgClass = isCurrentPlayer
    ? "bg-primary-50 border-primary-300"
    : "bg-gray-50 border-gray-200";

  return (
    <div className={`flex items-center mb-2 p-3 border rounded-lg ${bgClass}`}>
      <div className="mr-3">
        <div
          className="rounded-full flex items-center justify-center w-10 h-10"
          style={{
            backgroundColor: player.user.color,
          }}
        >
          <i className="fas fa-user text-white"></i>
        </div>
      </div>
      <div className="flex-1">
        <div className="font-semibold text-gray-900">
          {player.user.name}
          {isCurrentPlayer && (
            <i className="fas fa-user-check ml-2 text-primary-600"></i>
          )}
        </div>
        <div className="text-sm text-gray-600">{player.score} points</div>
      </div>
      {isAdmin && (
        <span className="bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded-full">
          Créateur
        </span>
      )}
    </div>
  );
};
