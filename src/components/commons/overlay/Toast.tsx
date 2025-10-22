import React from "react";
import type { ToastProps } from "../../../types";

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  show,
  onClose,
}) => {
  if (!show) return null;

  const getIcon = (): string => {
    switch (type) {
      case "success":
        return "fas fa-check-circle text-success mr-2";
      case "error":
        return "fas fa-exclamation-circle text-error mr-2";
      case "warning":
        return "fas fa-exclamation-triangle text-warning mr-2";
      default:
        return "fas fa-info-circle text-primary mr-2";
    }
  };

  const getBackgroundColor = (): string => {
    switch (type) {
      case "success":
        return "bg-success-light border-success";
      case "error":
        return "bg-error-light border-error";
      case "warning":
        return "bg-warning-light border-warning";
      default:
        return "bg-primary-light border-primary";
    }
  };

  return (
    <div
      className={`fixed top-4 right-4 max-w-sm w-full bg-background border rounded-lg shadow-lg p-4 z-50 ${getBackgroundColor()}`}
      role="alert"
    >
      <div className="flex items-start">
        <i className={getIcon()}></i>
        <div className="flex-1">
          <div className="font-medium text-text mb-1">Notification</div>
          <div className="text-sm text-text-light">{message}</div>
        </div>
        <button
          type="button"
          className="ml-4 text-text-light hover:text-text transition-colors"
          onClick={onClose}
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};
