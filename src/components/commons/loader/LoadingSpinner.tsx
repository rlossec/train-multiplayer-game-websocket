import React from "react";

interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Chargement...",
  size = "md",
}) => {
  const getSizeClasses = (): string => {
    switch (size) {
      case "sm":
        return "h-8 w-8";
      case "lg":
        return "h-16 w-16";
      default:
        return "h-12 w-12";
    }
  };

  return (
    <div className="text-center py-8">
      <div
        className={`inline-block animate-spin rounded-full border-4 border-primary border-t-transparent ${getSizeClasses()}`}
      ></div>
      <p className="mt-4 text-text-light">{message}</p>
    </div>
  );
};
