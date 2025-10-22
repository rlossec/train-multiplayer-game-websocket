import React from "react";

interface AdminControlsProps {
  questionClosed: boolean;
  onCloseQuestion: () => void;
  onNextQuestion: () => void;
  onEndGame: () => void;
}

export const AdminControls: React.FC<AdminControlsProps> = ({
  questionClosed,
  onCloseQuestion,
  onNextQuestion,
  onEndGame,
}) => {
  return (
    <div className="bg-background-alt rounded-xl shadow-lg p-6">
      <div className="bg-primary text-white px-4 py-3 rounded-lg mb-6">
        <h4 className="text-lg font-semibold">
          <i className="fas fa-crown mr-2"></i>Contrôles de question
        </h4>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          className="bg-warning hover:bg-warning-dark text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          onClick={onCloseQuestion}
          disabled={questionClosed}
        >
          <i className="fas fa-lock mr-2"></i>Clôturer
        </button>
        <button
          className="bg-success hover:bg-success-dark text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          onClick={onNextQuestion}
          disabled={!questionClosed}
        >
          <i className="fas fa-arrow-right mr-2"></i>Suivante
        </button>
        <button
          className="bg-error hover:bg-error-dark text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg sm:col-span-1"
          onClick={onEndGame}
        >
          <i className="fas fa-stop mr-2"></i>Terminer
        </button>
      </div>
    </div>
  );
};
