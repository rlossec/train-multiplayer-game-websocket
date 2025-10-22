import React from "react";
import type { QuestionOptionProps } from "../../types";

export const QuestionOption: React.FC<QuestionOptionProps> = ({
  option,
  index,
  isCorrect = false,
  isSelected = false,
  onClick,
}) => {
  let buttonClass = "border-primary-500 text-primary-500 hover:bg-primary-50";
  if (isCorrect) buttonClass = "border-success-500 bg-success-500 text-white";
  if (isSelected && !isCorrect)
    buttonClass = "border-danger-500 bg-danger-500 text-white";

  return (
    <div className="w-full md:w-1/2 mb-3 px-2">
      <button
        className={`w-full p-4 text-left border-2 rounded-lg transition-colors ${buttonClass}`}
        onClick={onClick}
        disabled={isCorrect || isSelected}
      >
        <div className="flex items-center">
          <span className="bg-gray-500 text-white text-sm font-medium px-3 py-1 rounded-full mr-3">
            {String.fromCharCode(65 + index)}
          </span>
          <span className="flex-1">{option}</span>
          {isCorrect && <i className="fas fa-check ml-auto"></i>}
          {isSelected && !isCorrect && <i className="fas fa-times ml-auto"></i>}
        </div>
      </button>
    </div>
  );
};
