import React from 'react';

export interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1rem',
  className = '',
}) => {
  return (
    <div
      style={{ width, height }}
      className={`bg-[var(--bg-secondary)] animate-pulse rounded ${className}`}
      aria-hidden="true"
    />
  );
};
