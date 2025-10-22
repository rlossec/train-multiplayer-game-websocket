import React from "react";
import type { Buzz } from "../../../types/lobby/buzz";

export interface BuzzItemProps {
  buzz: Buzz;
  buzzIndex: number;
  onValidate: (buzz: Buzz) => void;
}

export const BuzzItem: React.FC<BuzzItemProps> = ({
  buzz,
  buzzIndex,
  onValidate,
}) => {
  return (
    <div className="flex items-center p-4 border border-gray-200 rounded-lg mb-2 bg-white shadow-sm">
      <div className="mr-3">
        <span className="bg-warning-500 text-white text-sm font-medium px-2 py-1 rounded-full">
          {buzzIndex + 1}
        </span>
      </div>
      <div className="mr-3">
        <div className="rounded-full flex items-center justify-center w-8 h-8">
          <i className="fas fa-user text-white text-sm"></i>
        </div>
      </div>
      <div className="flex-1">
        <div className="font-semibold text-gray-900">{buzz.user.name}</div>
        <div className="text-sm text-gray-600">{buzz.buzzer_time || 0}s</div>
      </div>
      <div className="mr-3">
        <span className="bg-success-500 text-white text-sm font-medium px-2 py-1 rounded-full">
          {buzz.buzz_points} pts
        </span>
      </div>
      {onValidate && (
        <div className="ml-3">
          <button
            className="bg-success-500 hover:bg-success-600 text-white p-2 rounded-lg transition-colors"
            onClick={() => onValidate(buzz)}
          >
            <i className="fas fa-check"></i>
          </button>
        </div>
      )}
    </div>
  );
};
