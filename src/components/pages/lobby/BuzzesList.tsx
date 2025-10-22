import React from "react";
import { BuzzItem } from "./BuzzItem";
import type { Buzz } from "../../../types/lobby/buzz";

interface BuzzesListProps {
  buzzes: Buzz[];
  questionClosed: boolean;
  onValidateAnswer: (buzz: Buzz) => void;
}

export const BuzzesList: React.FC<BuzzesListProps> = ({
  buzzes,
  questionClosed,
  onValidateAnswer,
}) => {
  if (buzzes.length === 0) {
    return null;
  }

  return (
    <div className="bg-background rounded-xl shadow-lg">
      <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
        <h4 className="text-lg font-semibold">
          <i className="fas fa-bolt mr-2"></i>Réponses des joueurs (
          {buzzes.length})
        </h4>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {buzzes.map((buzz, index) => (
            <BuzzItem
              key={index}
              buzz={buzz}
              buzzIndex={index}
              onValidate={questionClosed ? onValidateAnswer : () => {}}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
