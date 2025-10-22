import React from "react";
import { Modal } from "./Modal";

interface SuccessModalProps {
  show: boolean;
  title: string;
  message: string;
  code?: string;
  onClose: () => void;
  onCopyCode?: () => void;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  show,
  title,
  message,
  code,
  onClose,
  onCopyCode,
  primaryAction,
  secondaryAction,
}) => {
  return (
    <Modal
      show={show}
      title={title}
      icon="fas fa-check-circle"
      onClose={onClose}
      primaryAction={primaryAction}
      secondaryAction={secondaryAction}
    >
      <div className="text-center mb-6">
        <i className="fas fa-check-circle text-6xl text-success mb-4"></i>
        <p className="text-text-light text-lg">{message}</p>
      </div>

      {code && (
        <div className="mb-6">
          <label className="block text-text font-semibold mb-2">
            Code du lobby :
          </label>
          <div className="flex items-center">
            <span className="font-mono text-2xl bg-background-alt px-4 py-2 rounded-lg border-2 border-border flex-1 text-center">
              {code}
            </span>
            {onCopyCode && (
              <button
                className="ml-3 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
                onClick={onCopyCode}
                title="Copier le code"
              >
                <i className="fas fa-copy"></i>
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};
