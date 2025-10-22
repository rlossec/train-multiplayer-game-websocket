import React from "react";

interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "error" | "secondary";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  onClick,
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  className = "",
}) => {
  const getVariantClasses = (): string => {
    switch (variant) {
      case "success":
        return "bg-success hover:bg-success-dark text-white";
      case "warning":
        return "bg-warning hover:bg-warning-dark text-white";
      case "error":
        return "bg-error hover:bg-error-dark text-white";
      case "secondary":
        return "bg-secondary hover:bg-secondary-dark text-white";
      default:
        return "bg-primary hover:bg-primary-dark text-white";
    }
  };

  const getSizeClasses = (): string => {
    switch (size) {
      case "sm":
        return "py-2 px-4 text-sm";
      case "lg":
        return "py-4 px-8 text-xl";
      default:
        return "py-3 px-6 text-base";
    }
  };

  return (
    <button
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        font-semibold rounded-lg transition-all transform hover:scale-105 
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none 
        shadow-lg ${className}
      `}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <i className="fas fa-spinner fa-spin mr-2"></i>
          Chargement...
        </>
      ) : (
        children
      )}
    </button>
  );
};
