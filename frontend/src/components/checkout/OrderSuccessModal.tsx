import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { OrderConfirmationData } from '../../services/cartService';
import { CheckCircle2, PackageCheck } from 'lucide-react';

export interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderConfirmationData | null;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!order) return null;

  const formattedTotal = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(parseFloat(order.total_amount));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Đặt Hàng Thành Công!">
      <div className="flex flex-col items-center gap-4 text-center py-2">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-950/40 text-[var(--status-success)] rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold font-serif text-[var(--text-primary)]">
            Cảm ơn bạn đã mua hàng!
          </h3>
          <p className="text-xs text-[var(--text-secondary)] max-w-sm">
            Đơn hàng của bạn đã được ghi nhận vào hệ thống MySQL và sẵn sàng xử lý vận chuyển.
          </p>
        </div>

        {/* Order Info Card */}
        <div className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] p-4 rounded-lg flex flex-col gap-2 text-xs text-left">
          <div className="flex justify-between border-b border-[var(--border-color)] pb-2">
            <span className="text-[var(--text-muted)]">Mã đơn hàng:</span>
            <span className="font-mono font-bold text-[var(--accent-primary)]">{order.order_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Trạng thái đơn:</span>
            <span className="font-semibold text-[var(--status-success)]">{order.status}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Trạng thái thanh toán:</span>
            <span className="font-semibold text-[var(--status-success)]">{order.payment_status}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-[var(--text-primary)] border-t border-[var(--border-color)] pt-2 mt-1">
            <span>Tổng số tiền:</span>
            <span className="text-[var(--accent-primary)]">{formattedTotal}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] bg-[var(--bg-surface)] p-2 rounded border border-[var(--border-color)] w-full justify-center">
          <PackageCheck className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Email xác nhận đơn hàng sẽ sớm được gửi tới quý khách.</span>
        </div>

        <Button variant="primary" onClick={onClose} className="w-full mt-2">
          Hoàn Tất & Tiếp Tục Mua Sắm
        </Button>
      </div>
    </Modal>
  );
};
