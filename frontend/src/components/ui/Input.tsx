import React, { useId } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  id,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--text-primary)]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={`w-full px-3 py-2 border rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] ${
          error ? 'border-[var(--status-error)]' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <span id={errorId} className="text-xs text-[var(--status-error)]">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={helperId} className="text-xs text-[var(--text-muted)]">
          {helperText}
        </span>
      )}
    </div>
  );
};
