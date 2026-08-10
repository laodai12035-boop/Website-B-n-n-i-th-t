import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders button text correctly', () => {
    render(<Button>Thêm vào giỏ</Button>);
    expect(screen.getByRole('button', { name: /Thêm vào giỏ/i })).toBeInTheDocument();
  });

  it('renders loading state when isLoading is true', () => {
    render(<Button isLoading>Thêm vào giỏ</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText(/Đang xử lý.../i)).toBeInTheDocument();
  });
});
