import React from "react";

interface HeaderProps {
  title: string;
  icon: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title, icon, subtitle }) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
        <i className={`${icon} mr-3`}></i>
        {title}
      </h1>
      {subtitle && (
        <p className="text-xl text-text-light max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
};
