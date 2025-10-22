import React from "react";
import { PlayerItem } from "./PlayerItem";
import type { Player } from "../../types/lobby/player";

interface PlayersListProps {
  players: Player[];
  currentPlayerId: string | null;
}

export const PlayersList: React.FC<PlayersListProps> = ({
  players,
  currentPlayerId,
}) => {
  return (
    <div className="bg-background rounded-xl shadow-lg">
      <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
        <h3 className="text-lg font-semibold">
          <i className="fas fa-users mr-2"></i>Joueurs ({players.length})
        </h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {players.map((player, index) => (
            <PlayerItem
              key={index}
              player={player}
              isCurrentPlayer={player.user?.id === currentPlayerId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
