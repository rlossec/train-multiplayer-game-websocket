import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/commons/base/Card";
import { LobbiesList } from "../components/lobby/LobbiesList";
import { Toast } from "../components/commons/overlay/Toast";
import { useLobbies } from "../hooks/useLobbies";
import type { ToastState } from "../types/toast";

export const HomePage: React.FC = () => {
  const { lobbies, loading, error, refreshLobbies } = useLobbies();
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: "",
    type: "info",
  });
  const navigate = useNavigate();

  const handleJoinLobby = (lobbyCode: string): void => {
    navigate(`/join/${lobbyCode}`);
  };

  const handleRefreshLobbies = async (): Promise<void> => {
    await refreshLobbies();
    setToast({
      show: true,
      message: "Liste des lobbies actualisée !",
      type: "success",
    });
  };

  const hideToast = (): void => {
    setToast({ show: false, message: "", type: "info" });
  };

  // Afficher les erreurs via toast
  React.useEffect(() => {
    if (error) {
      setToast({
        show: true,
        message: error,
        type: "error",
      });
    }
  }, [error]);

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card
            icon="fas fa-plus-circle text-success"
            title="Créer un lobby"
            description="Créez votre propre salle de quiz et invitez vos amis"
            buttonLabel="Créer"
            buttonIcon="fas fa-plus"
            buttonVariant="success"
            onClick={() => navigate("/create")}
          />
          <Card
            icon="fas fa-sign-in-alt text-primary"
            title="Rejoindre un lobby"
            description="Entrez le code d'un lobby pour rejoindre une partie"
            buttonLabel="Rejoindre"
            buttonIcon="fas fa-sign-in-alt"
            buttonVariant="primary"
            onClick={() => navigate("/join")}
          />
        </div>

        <LobbiesList
          lobbies={lobbies}
          loading={loading}
          onJoinLobby={handleJoinLobby}
          onRefresh={handleRefreshLobbies}
        />
      </div>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </>
  );
};
