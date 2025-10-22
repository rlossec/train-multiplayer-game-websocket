import React from "react";

interface InputLabelProps {
  htmlFor: string;
  icon?: string;
  label: string;
  description?: string;
  required?: boolean;
  children: React.ReactNode;
}

export const InputLabel: React.FC<InputLabelProps> = ({
  htmlFor,
  icon,
  label,
  description,
  required = false,
  children,
}) => {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-text mb-2"
      >
        {icon && <i className={`${icon} mr-1`}></i>}
        {label}
        {required && <span className="text-error ml-1">*</span>}
      </label>
      {children}
      {description && (
        <p className="mt-1 text-sm text-text-light">{description}</p>
      )}
    </div>
  );
};
