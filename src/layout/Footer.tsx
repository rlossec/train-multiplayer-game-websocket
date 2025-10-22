import React from "react";

interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  return (
    <footer
      className={`bg-background border-t border-border py-6 mt-auto ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Section principale */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-text mb-3">
              <i className="fas fa-gamepad mr-2 text-primary"></i>
              Quiz Multijoueur
            </h3>
            <p className="text-text-light text-sm">
              Créez et rejoignez des lobbies de quiz en temps réel avec vos
              amis.
            </p>
          </div>

          {/* Liens utiles */}
          <div className="text-center">
            <h4 className="text-md font-semibold text-text mb-3">
              Liens utiles
            </h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fas fa-question-circle mr-1"></i>
                  Comment jouer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fas fa-cog mr-1"></i>
                  Paramètres
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  <i className="fas fa-info-circle mr-1"></i>À propos
                </a>
              </li>
            </ul>
          </div>

          {/* Technologies */}
          <div className="text-center md:text-right">
            <h4 className="text-md font-semibold text-text mb-3">
              Technologies
            </h4>
            <div className="flex justify-center md:justify-end space-x-3 text-sm text-text-light">
              <span className="bg-primary text-white px-2 py-1 rounded text-xs">
                React
              </span>
              <span className="bg-secondary text-white px-2 py-1 rounded text-xs">
                TypeScript
              </span>
              <span className="bg-success text-white px-2 py-1 rounded text-xs">
                Tailwind
              </span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-6 pt-4 text-center">
          <p className="text-xs text-text-light opacity-75">
            © 2024 Quiz Multijoueur - Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
};
