import React from "react";
import { ActionButton } from "../base/ActionButton";

interface ModalProps {
  show: boolean;
  title: string;
  icon?: string;
  children: React.ReactNode;
  onClose: () => void;
  primaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "success" | "warning" | "error" | "secondary";
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "success" | "warning" | "error" | "secondary";
  };
  size?: "sm" | "md" | "lg";
}

export const Modal: React.FC<ModalProps> = ({
  show,
  title,
  icon,
  children,
  onClose,
  primaryAction,
  secondaryAction,
  size = "md",
}) => {
  if (!show) return null;

  const getSizeClasses = (): string => {
    switch (size) {
      case "sm":
        return "max-w-sm";
      case "lg":
        return "max-w-lg";
      default:
        return "max-w-md";
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`bg-background rounded-xl shadow-xl w-full ${getSizeClasses()}`}
      >
        <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold flex items-center">
              {icon && <i className={`${icon} mr-2`}></i>}
              {title}
            </h3>
            <button
              className="text-white hover:text-primary-light transition-colors"
              onClick={onClose}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          {children}

          {(primaryAction || secondaryAction) && (
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              {primaryAction && (
                <ActionButton
                  onClick={primaryAction.onClick}
                  variant={primaryAction.variant || "primary"}
                  size="lg"
                  className="flex-1"
                >
                  {primaryAction.label}
                </ActionButton>
              )}
              {secondaryAction && (
                <ActionButton
                  onClick={secondaryAction.onClick}
                  variant={secondaryAction.variant || "secondary"}
                  size="lg"
                  className="flex-1"
                >
                  {secondaryAction.label}
                </ActionButton>
              )}
              <ActionButton
                onClick={onClose}
                variant="secondary"
                size="lg"
                className="flex-1"
              >
                <i className="fas fa-times mr-2"></i>Fermer
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
