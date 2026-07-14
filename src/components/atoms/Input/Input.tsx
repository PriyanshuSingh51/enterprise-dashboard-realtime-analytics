import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, id, ...rest }) => {
  return (
    <div className="input-field">
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} {...rest} />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};
