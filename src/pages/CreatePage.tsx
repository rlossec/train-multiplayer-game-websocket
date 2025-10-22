import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormCard } from "../components/commons/forms/FormCard";
import { InputLabel } from "../components/commons/forms/InputLabel";
import { ActionButton } from "../components/commons/base/ActionButton";
import { SuccessModal } from "../components/commons/overlay/SuccessModal";
import { Toast } from "../components/commons/overlay/Toast";
import { useLobbies } from "../hooks/useLobbies";
import { createUserSession } from "../utils/userId";

import type { CreateLobbyForm } from "../types/lobby/lobby";
import type { ToastState } from "../types/toast";

export const CreatePage: React.FC = () => {
  const { createLobby } = useLobbies();
  const [formData, setFormData] = useState<CreateLobbyForm>({
    lobbyName: "",
    ownerName: "",
    ownerColor: "#3b82f6",
    maxPlayers: 4,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [lobbyCode, setLobbyCode] = useState<string>("");
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: "",
    type: "info",
  });
  const navigate = useNavigate();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "maxPlayers" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await createLobby(formData);
      if (result) {
        setLobbyCode(result.code);
        setShowModal(true);
        showToast("Lobby créé avec succès !", "success");
      } else {
        showToast("Erreur lors de la création du lobby", "error");
      }
    } catch {
      showToast("Erreur lors de la création du lobby", "error");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (): void => {
    navigator.clipboard.writeText(lobbyCode).then(() => {
      showToast("Code copié dans le presse-papiers !", "success");
    });
  };

  const joinLobby = (): void => {
    // Créer la session utilisateur avant de rejoindre
    const userSession = createUserSession(
      formData.ownerName,
      formData.ownerColor
    );

    // Naviguer vers le lobby avec l'ID utilisateur
    navigate(
      `/lobby/${lobbyCode}?userId=${
        userSession.userId
      }&name=${encodeURIComponent(
        formData.ownerName
      )}&color=${encodeURIComponent(formData.ownerColor)}`
    );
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
        <FormCard title="Configuration du lobby" icon="fas fa-cog">
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputLabel
              htmlFor="lobbyName"
              icon="fas fa-tag"
              label="Nom du lobby"
              description="Choisissez un nom pour votre lobby"
              required
            >
              <input
                type="text"
                id="lobbyName"
                name="lobbyName"
                value={formData.lobbyName}
                onChange={handleInputChange}
                placeholder="Ex: Quiz du weekend"
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-success focus:border-transparent"
                required
              />
            </InputLabel>

            <InputLabel
              htmlFor="ownerName"
              icon="fas fa-user"
              label="Votre nom d'administrateur"
              description="Votre nom visible par les autres joueurs"
              required
            >
              <input
                type="text"
                id="ownerName"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleInputChange}
                placeholder="Ex: Admin"
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-success focus:border-transparent"
                required
              />
            </InputLabel>

            <InputLabel
              htmlFor="ownerColor"
              icon="fas fa-palette"
              label="Votre couleur"
              description="Choisissez une couleur pour vous identifier"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  id="ownerColor"
                  name="ownerColor"
                  value={formData.ownerColor}
                  onChange={handleInputChange}
                  className="w-12 h-12 border border-border rounded-lg cursor-pointer"
                  title="Choisir une couleur"
                />
                <p className="text-sm text-text-light">
                  Choisissez une couleur pour vous identifier
                </p>
              </div>
            </InputLabel>

            <InputLabel
              htmlFor="maxPlayers"
              icon="fas fa-users"
              label="Nombre maximum de joueurs"
              description="Détermine le nombre maximum de joueurs qui peuvent rejoindre"
              required
            >
              <select
                id="maxPlayers"
                name="maxPlayers"
                value={formData.maxPlayers}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-success focus:border-transparent"
                required
              >
                <option value="2">2 joueurs</option>
                <option value="4">4 joueurs</option>
                <option value="6">6 joueurs</option>
                <option value="8">8 joueurs</option>
                <option value="10">10 joueurs</option>
                <option value="12">12 joueurs</option>
              </select>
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
                variant="success"
                size="lg"
                loading={loading}
                disabled={loading}
                className="flex-1"
              >
                <i className="fas fa-plus mr-2"></i>Créer le lobby
              </ActionButton>
            </div>
          </form>
        </FormCard>
      </div>

      <SuccessModal
        show={showModal}
        title="Lobby créé avec succès !"
        message="Votre lobby a été créé. Partagez le code avec vos amis pour qu'ils puissent vous rejoindre."
        code={lobbyCode}
        onClose={() => setShowModal(false)}
        onCopyCode={copyToClipboard}
        primaryAction={{
          label: "Rejoindre le lobby",
          onClick: joinLobby,
        }}
        secondaryAction={{
          label: "Retour à l'accueil",
          onClick: () => navigate("/"),
        }}
      />

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </>
  );
};
