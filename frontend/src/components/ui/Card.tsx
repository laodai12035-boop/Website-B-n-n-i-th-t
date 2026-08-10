import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-lg p-4 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all ${
        onClick ? 'cursor-pointer hover:border-[var(--accent-primary)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
