import React from 'react';
import { CartState } from '../../services/cartService';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { Trash2, Plus, Minus, Truck } from 'lucide-react';

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartState;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (itemId: number) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const subtotalNum = parseFloat(cart.subtotal || '0');
  const freeShippingThreshold = 20000000;
  const progressPercent = Math.min(100, (subtotalNum / freeShippingThreshold) * 100);

  const formattedSubtotal = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(subtotalNum);

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Giỏ Hàng Nội Thất">
      <div className="flex flex-col gap-4 h-full">
        {/* Free Shipping Progress Indicator */}
        <div className="bg-[var(--bg-secondary)] p-3 rounded-lg flex flex-col gap-1.5 border border-[var(--border-color)]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
            <Truck className="w-4 h-4 text-[var(--accent-primary)]" />
            {subtotalNum >= freeShippingThreshold ? (
              <span className="text-[var(--status-success)]">Bạn được MIỄN PHÍ vận chuyển đồ gỗ!</span>
            ) : (
              <span>
                Mua thêm{' '}
                <strong className="text-[var(--accent-primary)]">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
                    freeShippingThreshold - subtotalNum
                  )}
                </strong>{' '}
                để được miễn phí vận chuyển!
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-[var(--border-color)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--accent-primary)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        {cart.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-12 text-center text-[var(--text-muted)] gap-2">
            <span className="text-4xl">🛒</span>
            <p className="text-sm">Giỏ hàng của bạn đang trống</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 border border-[var(--border-color)] rounded-lg bg-[var(--bg-surface)] items-center"
              >
                {item.product.primary_image && (
                  <img
                    src={item.product.primary_image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                )}
                <div className="flex-1 flex flex-col gap-1">
                  <h4 className="font-semibold text-xs line-clamp-1 text-[var(--text-primary)]">
                    {item.product.name}
                  </h4>
                  <span className="text-xs text-[var(--accent-primary)] font-bold">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
                      parseFloat(item.product.price)
                    )}
                  </span>
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 rounded border border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
                      aria-label="Giảm số lượng"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold px-1">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 rounded border border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
                      aria-label="Tăng số lượng"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1.5 text-[var(--status-error)] hover:bg-red-50 dark:hover:bg-red-950/30 rounded"
                  title="Xóa khỏi giỏ"
                  aria-label="Xóa khỏi giỏ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer Checkout Trigger */}
        <div className="mt-auto border-t border-[var(--border-color)] pt-4 flex flex-col gap-3">
          <div className="flex justify-between font-semibold text-sm">
            <span>Tạm tính hàng:</span>
            <span className="text-[var(--accent-primary)] font-bold">{formattedSubtotal}</span>
          </div>
          <Button
            variant="primary"
            disabled={cart.items.length === 0}
            onClick={onProceedToCheckout}
            className="w-full"
          >
            Tiến Hành Thanh Toán ({cart.total_items})
          </Button>
        </div>
      </div>
    </Drawer>
  );
};
