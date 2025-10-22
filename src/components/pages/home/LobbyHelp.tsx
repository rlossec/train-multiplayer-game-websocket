import React from "react";

export const LobbyHelp: React.FC = () => {
  return (
    <div className="bg-background rounded-lg shadow-md mt-6">
      <div className="bg-secondary text-white px-6 py-4 rounded-t-lg">
        <h3 className="text-lg font-semibold flex items-center">
          <i className="fas fa-question-circle mr-2"></i>
          Comment obtenir un code de lobby ?
        </h3>
      </div>
      <div className="p-6">
        <ul className="space-y-2 text-text-light">
          <li className="flex items-start">
            <i className="fas fa-check text-success mr-2 mt-1"></i>
            Demandez le code à la personne qui a créé le lobby
          </li>
          <li className="flex items-start">
            <i className="fas fa-check text-success mr-2 mt-1"></i>
            Le code est affiché après la création d'un nouveau lobby
          </li>
          <li className="flex items-start">
            <i className="fas fa-check text-success mr-2 mt-1"></i>
            Vous pouvez aussi rejoindre un lobby depuis la page d'accueil
          </li>
        </ul>
      </div>
    </div>
  );
};
