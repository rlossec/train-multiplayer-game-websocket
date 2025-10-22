import React from "react";
import { Link } from "react-router-dom";

export const Navbar: React.FC = () => {
  const toggleTheme = () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    html.setAttribute("data-theme", newTheme);
  };

  return (
    <nav className="bg-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link
              className="flex items-center text-white text-xl font-bold"
              to="/"
            >
              <i className="fas fa-brain mr-2"></i>
              Quiz Multijoueur
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              className="text-white hover:text-primary-light px-3 py-2 rounded-md text-sm font-medium transition-colors"
              to="/"
            >
              <i className="fas fa-home mr-1"></i>
              Accueil
            </Link>
            <Link
              className="text-white hover:text-primary-light px-3 py-2 rounded-md text-sm font-medium transition-colors"
              to="/create"
            >
              <i className="fas fa-plus mr-1"></i>
              Créer
            </Link>
            <Link
              className="text-white hover:text-primary-light px-3 py-2 rounded-md text-sm font-medium transition-colors"
              to="/join"
            >
              <i className="fas fa-sign-in-alt mr-1"></i>
              Rejoindre
            </Link>
            <button
              onClick={toggleTheme}
              className="text-white hover:text-primary-light px-3 py-2 rounded-md text-sm font-medium transition-colors"
              title="Basculer le thème"
            >
              <i className="fas fa-moon"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
