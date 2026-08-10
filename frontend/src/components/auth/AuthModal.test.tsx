import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AuthModal } from './AuthModal';

describe('AuthModal Component', () => {
  it('renders login form by default', () => {
    render(<AuthModal isOpen={true} onClose={vi.fn()} onSuccess={vi.fn()} />);
    expect(screen.getByRole('heading', { name: /Đăng Nhập Tài Khoản/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Địa chỉ Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mật khẩu/i)).toBeInTheDocument();
  });

  it('switches to registration tab when clicked', () => {
    render(<AuthModal isOpen={true} onClose={vi.fn()} onSuccess={vi.fn()} />);
    const registerTab = screen.getByRole('button', { name: /Tạo Tài Khoản/i });
    fireEvent.click(registerTab);

    expect(screen.getByRole('heading', { name: /Đăng Ký Tài Khoản Mới/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Họ/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Tên/i)).toBeInTheDocument();
  });
});
