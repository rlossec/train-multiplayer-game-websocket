import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { LobbyHeader } from "../components/lobby/LobbyHeader";
import { PlayersList } from "../components/lobby/PlayersList";
import { WaitingRoom } from "../components/lobby/WaitingRoom";
import { QuestionCard } from "../components/question/GameQuestion";
import { Toast } from "../components/commons/overlay/Toast";
import { BuzzesList } from "../components/pages/lobby/BuzzesList";
import { AdminControls } from "../components/pages/lobby/AdminControls";

import { useLobby } from "../hooks/useLobby";
import { usePlayers } from "../hooks/usePlayers";
import { useGame } from "../hooks/useGame";
import { getCurrentUserInfo } from "../utils/userId";

import type { ToastState } from "../types/toast";

export const LobbyPage: React.FC = () => {
  const { lobbyCode } = useParams<{ lobbyCode: string }>();
  const [searchParams] = useSearchParams();
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: "",
    type: "info",
  });

  // Hooks pour gérer l'état du lobby
  const {
    lobby,
    loading: lobbyLoading,
    error: lobbyError,
  } = useLobby(lobbyCode);

  const { players } = usePlayers(lobbyCode);
  const { currentQuestion, questionNumber, buzzes, gameStarted, startGame } =
    useGame(lobbyCode);

  // Récupérer les informations de l'utilisateur actuel
  const currentUserInfo = getCurrentUserInfo();
  const currentUserId =
    searchParams.get("userId") || currentUserInfo?.id || null;

  const isCreator = lobby?.is_creator || false;

  // Ajouter le joueur actuel au lobby s'il n'y est pas déjà
  useEffect(() => {
    if (
      lobby &&
      searchParams.get("name") &&
      searchParams.get("color") &&
      currentUserId
    ) {
      const playerName = searchParams.get("name")!;

      // Vérifier si le joueur existe déjà
      const playerExists = players.some((p) => p.user?.id === currentUserId);
      if (!playerExists) {
        // TODO: Implémenter l'ajout du joueur via le service
        console.log(
          `Ajout du joueur ${playerName} (${currentUserId}) au lobby ${lobbyCode}`
        );
      }
    }
  }, [lobby, players, searchParams, currentUserId, lobbyCode]);

  // Afficher les erreurs via toast
  useEffect(() => {
    if (lobbyError) {
      setToast({
        show: true,
        message: lobbyError,
        type: "error",
      });
    }
  }, [lobbyError]);

  const copyLobbyCode = (): void => {
    if (!lobbyCode) return;
    navigator.clipboard.writeText(lobbyCode).then(() => {
      showToast("Code du lobby copié !", "success");
    });
  };

  const handleStartGame = async (): Promise<void> => {
    try {
      await startGame();
      showToast("Partie lancée !", "success");
    } catch {
      showToast("Erreur lors du démarrage de la partie", "error");
    }
  };

  const showToast = (
    message: string,
    type: ToastState["type"] = "info"
  ): void => {
    setToast({ show: true, message, type });
  };

  const hideToast = (): void => {
    setToast({ show: false, message: "", type: "info" });
  };

  if (lobbyLoading) {
    return (
      <div className="min-h-screen bg-background-alt flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
          <p className="mt-6 text-xl text-text-light">Chargement du lobby...</p>
        </div>
      </div>
    );
  }

  if (!lobby || !lobbyCode) {
    return (
      <div className="min-h-screen bg-background-alt flex items-center justify-center">
        <div className="bg-background border border-error rounded-xl shadow-xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <i className="fas fa-exclamation-triangle text-6xl text-error mb-6"></i>
            <h4 className="text-2xl font-bold text-text mb-4">
              Lobby introuvable
            </h4>
            <p className="text-text-light mb-6">
              Le lobby demandé n'existe pas ou a été fermé.
            </p>
            <button
              onClick={() => (window.location.href = "/")}
              className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <i className="fas fa-home mr-2"></i>Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-alt">
      {/* En-tête du lobby */}
      <LobbyHeader
        lobbyInfo={lobby}
        lobbyCode={lobbyCode!}
        isCreator={isCreator}
        onCopyCode={copyLobbyCode}
      />

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Sidebar - Liste des joueurs */}
          <div className="xl:col-span-1">
            <PlayersList players={players} currentPlayerId={currentUserId} />
          </div>

          {/* Zone principale - Jeu */}
          <div className="xl:col-span-3">
            {/* Vue d'attente */}
            {!gameStarted && (
              <WaitingRoom
                isCreator={isCreator}
                onStartGame={handleStartGame}
              />
            )}

            {/* Vue de jeu */}
            {gameStarted && currentQuestion && (
              <div className="space-y-6">
                {/* Question principale */}
                <QuestionCard
                  question={currentQuestion}
                  questionNumber={questionNumber}
                  isCreator={isCreator}
                  questionClosed={false}
                  onSubmitAnswer={() => {}}
                />

                {/* Zone des buzz */}
                <BuzzesList
                  buzzes={buzzes}
                  questionClosed={false}
                  onValidateAnswer={() => {}}
                />

                {/* Contrôles admin */}
                {isCreator && (
                  <AdminControls
                    questionClosed={false}
                    onCloseQuestion={() => {}}
                    onNextQuestion={() => {}}
                    onEndGame={() => {}}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </div>
  );
};
