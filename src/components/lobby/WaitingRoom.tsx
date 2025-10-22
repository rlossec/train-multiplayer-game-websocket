import React from "react";

interface WaitingRoomProps {
  isCreator: boolean;
  onStartGame: () => void;
}

export const WaitingRoom: React.FC<WaitingRoomProps> = ({
  isCreator,
  onStartGame,
}) => {
  return (
    <div className="bg-background rounded-xl shadow-lg">
      <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
        <h3 className="text-xl font-semibold">
          <i className="fas fa-clock mr-2"></i>En attente
        </h3>
      </div>
      <div className="p-8 text-center">
        <div className="mb-8">
          <i className="fas fa-hourglass-half text-8xl text-text-light mb-6"></i>
          <h4 className="text-2xl font-semibold text-text-light mb-4">
            En attente du créateur...
          </h4>
          <p className="text-text-light text-lg max-w-md mx-auto">
            Le créateur du lobby peut lancer la partie quand il le souhaite.
          </p>
        </div>

        {/* Boutons du créateur */}
        {isCreator && (
          <div className="space-y-4">
            <button
              className="bg-success hover:bg-success-dark text-white font-bold py-4 px-8 rounded-xl text-xl transition-all transform hover:scale-105 shadow-lg"
              onClick={onStartGame}
            >
              <i className="fas fa-play mr-3"></i>Lancer la partie
            </button>
            <p className="text-text-light text-sm">
              Vous êtes l'administrateur de ce lobby
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
