import React from "react";
import type { Question as QuestionType } from "../../types";

interface QuestionCardProps {
  question: QuestionType;
  questionNumber: number;
  isCreator: boolean;
  questionClosed: boolean;
  onSubmitAnswer: (answer: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  isCreator,
  questionClosed,
  onSubmitAnswer,
}) => {
  const handleSubmitAnswer = (answer: string): void => {
    onSubmitAnswer(answer);
  };

  return (
    <div className="bg-background rounded-xl shadow-lg">
      <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-xl font-semibold mb-2 sm:mb-0">
            <i className="fas fa-brain mr-2"></i>Question {questionNumber}
          </h3>
          <div className="flex space-x-3">
            <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-lg font-semibold">
              {question.points} pts
            </span>
            <span className="bg-secondary bg-opacity-20 text-white px-3 py-1 rounded-lg font-semibold">
              {question.category}
            </span>
          </div>
        </div>
      </div>
      <div className="p-8">
        <h4 className="text-3xl font-bold text-text mb-8 text-center leading-relaxed">
          {question.question}
        </h4>

        {/* Interface différente selon le rôle */}
        {isCreator ? (
          // Interface admin : afficher la bonne réponse
          <div className="bg-success-light border-2 border-success rounded-xl p-6 mb-8">
            <h5 className="text-success font-bold text-lg mb-3">
              <i className="fas fa-lightbulb mr-2"></i>Réponse correcte :
            </h5>
            <p className="text-success font-bold text-2xl">
              {question.options[question.correct]}
            </p>
          </div>
        ) : (
          // Interface joueur : champ de réponse
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                className="flex-1 px-6 py-4 border-2 border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary text-xl bg-background-alt"
                placeholder="Tapez votre réponse ici..."
                onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    const target = e.target as HTMLInputElement;
                    handleSubmitAnswer(target.value);
                    target.value = "";
                  }
                }}
                disabled={questionClosed}
              />
              <button
                className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                onClick={() => {
                  const input = document.querySelector(
                    'input[placeholder="Tapez votre réponse ici..."]'
                  ) as HTMLInputElement;
                  if (input) {
                    handleSubmitAnswer(input.value);
                    input.value = "";
                  }
                }}
                disabled={questionClosed}
              >
                <i className="fas fa-paper-plane mr-2"></i>Envoyer
              </button>
            </div>
            {questionClosed && (
              <p className="text-warning font-semibold mt-3 text-center">
                <i className="fas fa-lock mr-2"></i>Question fermée
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
