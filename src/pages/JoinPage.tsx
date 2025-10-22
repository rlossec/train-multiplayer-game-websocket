import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FormCard } from "../components/commons/forms/FormCard";
import { InputLabel } from "../components/commons/forms/InputLabel";
import { ActionButton } from "../components/commons/base/ActionButton";
import { LobbyInfoCard } from "../components/lobby/LobbyInfoCard";
import { LobbyHelp } from "../components/pages/home/LobbyHelp";
import { Toast } from "../components/commons/overlay/Toast";
import { createUserSession } from "../utils/userId";
import type { JoinLobbyForm, LobbyInfoFromUrl } from "../types/lobby/lobby";
import type { ToastState } from "../types/toast";

export const JoinPage: React.FC = () => {
  const { lobbyCode: urlLobbyCode } = useParams<{ lobbyCode?: string }>();
  const [formData, setFormData] = useState<JoinLobbyForm>({
    lobbyCode: urlLobbyCode || "",
    playerName: "",
    playerColor: "#3b82f6",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [lobbyInfo, setLobbyInfo] = useState<LobbyInfoFromUrl | null>(null);
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: "",
    type: "info",
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (urlLobbyCode) {
      // Simulation de récupération des infos du lobby
      setLobbyInfo({
        name: "Quiz du Weekend",
        current_players: 2,
        max_players: 6,
      });
    }
  }, [urlLobbyCode]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    let processedValue = value;

    if (name === "lobbyCode") {
      // Auto-formatage du code du lobby
      processedValue = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (processedValue.length > 8) {
        processedValue = processedValue.substring(0, 8);
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));
  };

  const validateLobbyCode = (code: string): boolean => {
    return /^[A-Z0-9]{8}$/.test(code);
  };

  const validatePlayerName = (name: string): boolean => {
    return name.trim().length >= 2 && name.trim().length <= 20;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!validateLobbyCode(formData.lobbyCode)) {
      showToast("Le code du lobby doit faire exactement 8 caractères", "error");
      return;
    }

    if (!validatePlayerName(formData.playerName)) {
      showToast("Le nom doit contenir entre 2 et 20 caractères", "error");
      return;
    }

    setLoading(true);

    // Simulation de connexion au lobby
    setTimeout(() => {
      setLoading(false);
      showToast("Connexion réussie ! Redirection...", "success");
      setTimeout(() => {
        // Créer la session utilisateur avant de rejoindre
        const userSession = createUserSession(
          formData.playerName,
          formData.playerColor
        );

        // Naviguer vers le lobby avec l'ID utilisateur
        navigate(
          `/lobby/${formData.lobbyCode}?userId=${
            userSession.userId
          }&name=${encodeURIComponent(
            formData.playerName
          )}&color=${encodeURIComponent(formData.playerColor)}`
        );
      }, 1000);
    }, 1500);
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

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <FormCard title="Informations de connexion" icon="fas fa-user-plus">
          {lobbyInfo && <LobbyInfoCard lobbyInfo={lobbyInfo} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <InputLabel
              htmlFor="lobbyCode"
              icon="fas fa-key"
              label="Code du lobby"
              description="Entrez le code à 8 caractères fourni par le créateur du lobby"
              required
            >
              <input
                type="text"
                id="lobbyCode"
                name="lobbyCode"
                value={formData.lobbyCode}
                onChange={handleInputChange}
                placeholder="ABC12345"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-center text-xl font-mono tracking-wider"
                style={{
                  fontFamily: "monospace",
                  letterSpacing: "0.2em",
                }}
                required
                readOnly={!!urlLobbyCode}
              />
            </InputLabel>

            <InputLabel
              htmlFor="playerName"
              icon="fas fa-user"
              label="Votre pseudo"
              description="Choisissez un nom visible par les autres joueurs"
              required
            >
              <input
                type="text"
                id="playerName"
                name="playerName"
                value={formData.playerName}
                onChange={handleInputChange}
                placeholder="Ex: Player1"
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
                maxLength={20}
              />
            </InputLabel>

            <InputLabel
              htmlFor="playerColor"
              icon="fas fa-palette"
              label="Couleur (optionnelle)"
              description="Choisissez une couleur pour vous identifier"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  id="playerColor"
                  name="playerColor"
                  value={formData.playerColor}
                  onChange={handleInputChange}
                  className="w-12 h-12 border border-border rounded-lg cursor-pointer"
                  title="Choisir une couleur"
                />
                <p className="text-sm text-text-light">
                  Choisissez une couleur pour vous identifier
                </p>
              </div>
            </InputLabel>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <ActionButton
                onClick={() => navigate("/")}
                variant="secondary"
                size="lg"
                className="flex-1"
              >
                <i className="fas fa-arrow-left mr-2"></i>Retour
              </ActionButton>
              <ActionButton
                onClick={() => {}} // Le submit sera géré par le form
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="flex-1"
              >
                <i className="fas fa-sign-in-alt mr-2"></i>Rejoindre le lobby
              </ActionButton>
            </div>
          </form>
        </FormCard>

        <LobbyHelp />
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
