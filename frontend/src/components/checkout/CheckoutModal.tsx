import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { CheckoutPayload, CartState } from '../../services/cartService';
import { CreditCard, ShieldCheck } from 'lucide-react';

export interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartState;
  onSubmit: (payload: CheckoutPayload) => Promise<void>;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onSubmit,
}) => {
  const [name, setName] = useState('Nguyễn Văn A');
  const [email, setEmail] = useState('nguyenvana@example.com');
  const [phone, setPhone] = useState('0987654321');
  const [street, setStreet] = useState('123 Đường Nguyễn Huệ');
  const [district, setDistrict] = useState('Quận 1');
  const [city, setCity] = useState('TP. Hồ Chí Minh');
  const [provider, setProvider] = useState<'STRIPE' | 'PAYPAL'>('STRIPE');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subtotalNum = parseFloat(cart.subtotal || '0');
  const shippingFee = subtotalNum >= 20000000 ? 0 : 500000;
  const totalAmount = subtotalNum + shippingFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await onSubmit({
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        shipping_address: { street, district, city },
        payment_provider: provider,
        payment_token: `pm_card_visa_${provider.toLowerCase()}_token_test`,
      });
      onClose();
    } catch (err: any) {
      setError(err.message || 'Thanh toán thất bại, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Thanh Toán Đơn Hàng Nội Thất">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded text-xs border border-red-200">
            {error}
          </div>
        )}

        {/* Informational Customer Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            label="Họ và Tên người nhận"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Số điện thoại"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <Input
          label="Email nhận thông báo"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            label="Địa chỉ nhà / Tòa nhà"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            required
          />
          <Input
            label="Quận / Huyện"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            required
          />
          <Input
            label="Tỉnh / Thành phố"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        {/* Payment Provider Tokenized Selection */}
        <div className="flex flex-col gap-2 border-t border-[var(--border-color)] pt-3 mt-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Phương Thức Thanh Toán Bảo Mật (Tokenized)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setProvider('STRIPE')}
              className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 transition-colors ${
                provider === 'STRIPE'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-light)] text-[var(--accent-primary)] font-bold'
                  : 'border-[var(--border-color)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span className="text-xs">Stripe Elements</span>
            </button>

            <button
              type="button"
              onClick={() => setProvider('PAYPAL')}
              className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 transition-colors ${
                provider === 'PAYPAL'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-light)] text-[var(--accent-primary)] font-bold'
                  : 'border-[var(--border-color)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]'
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs">PayPal Express</span>
            </button>
          </div>
        </div>

        {/* Summary Breakdown */}
        <div className="bg-[var(--bg-secondary)] p-3 rounded-lg flex flex-col gap-1.5 text-xs text-[var(--text-primary)] border border-[var(--border-color)]">
          <div className="flex justify-between">
            <span>Tạm tính ({cart.total_items} món):</span>
            <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotalNum)}</span>
          </div>
          <div className="flex justify-between">
            <span>Phí vận chuyển đồ gỗ:</span>
            <span>
              {shippingFee === 0 ? (
                <strong className="text-[var(--status-success)]">Miễn phí</strong>
              ) : (
                new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(shippingFee)
              )}
            </span>
          </div>
          <div className="flex justify-between font-bold text-sm text-[var(--accent-primary)] border-t border-[var(--border-color)] pt-1.5 mt-1">
            <span>Tổng thanh toán:</span>
            <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount)}</span>
          </div>
        </div>

        <Button type="submit" variant="primary" isLoading={loading} className="w-full mt-2">
          Xác Nhận & Thanh Toán Qua {provider}
        </Button>
      </form>
    </Modal>
  );
};
