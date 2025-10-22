import React from "react";

interface FormCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

export const FormCard: React.FC<FormCardProps> = ({
  title,
  icon,
  children,
  className = "",
}) => {
  return (
    <div className={`bg-background rounded-xl shadow-lg ${className}`}>
      <div className="bg-primary text-white px-6 py-4 rounded-t-xl">
        <h3 className="text-xl font-semibold">
          <i className={`${icon} mr-2`}></i>
          {title}
        </h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};
