import React from "react";
import { ActionButton } from "./ActionButton";

interface CardProps {
  icon: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonIcon: string;
  buttonVariant: "primary" | "success" | "warning" | "error" | "secondary";
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({
  icon,
  title,
  description,
  buttonLabel,
  buttonIcon,
  buttonVariant,
  onClick,
}) => {
  return (
    <div className="card bg-background rounded-lg shadow-md p-8 text-center">
      <i className={`${icon} text-5xl mb-4`}></i>
      <h3 className="card-title text-2xl font-semibold text-text mb-3">
        {title}
      </h3>
      <p className="card-description text-text-light mb-6">{description}</p>
      <div className="card-actions">
        <ActionButton onClick={onClick} variant={buttonVariant} size="lg">
          <i className={`${buttonIcon} mr-2`}></i>
          {buttonLabel}
        </ActionButton>
      </div>
    </div>
  );
};
