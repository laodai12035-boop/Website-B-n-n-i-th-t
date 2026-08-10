import React from 'react';

export interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'info', children }) => {
  const variantStyles = {
    success: 'bg-[var(--status-success)] text-white',
    warning: 'bg-[var(--status-warning)] text-white',
    error: 'bg-[var(--status-error)] text-white',
    info: 'bg-[var(--accent-light)] text-[var(--accent-primary)]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
};
