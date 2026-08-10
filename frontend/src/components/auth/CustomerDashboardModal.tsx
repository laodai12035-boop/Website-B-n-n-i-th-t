import React, { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  UserProfile,
  UserOrder,
  fetchUserOrders,
  requestGDPRDataErasure,
} from '../../services/authService';
import { Package, User, ShieldAlert, LogOut } from 'lucide-react';

export interface CustomerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onLogout: () => void;
}

export const CustomerDashboardModal: React.FC<CustomerDashboardModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogout,
}) => {
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [gdprConfirm, setGdprConfirm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetchUserOrders().then((data) => {
        setOrders(data);
        setLoading(false);
      });
    }
  }, [isOpen]);

  const handleGdprErasure = async () => {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ dữ liệu cá nhân theo GDPR không? Thao tác này không thể hoàn tác.')) {
      await requestGDPRDataErasure();
      onLogout();
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Trang Cá Nhân Khách Hàng">
      <div className="flex flex-col gap-6 max-h-[70vh] overflow-y-auto pr-1">
        {/* User Info Header */}
        <div className="flex items-center justify-between bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center font-bold">
              {user.first_name[0] || 'U'}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm text-[var(--text-primary)]">{user.full_name}</span>
              <span className="text-xs text-[var(--text-muted)]">{user.email}</span>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={onLogout} title="Đăng xuất">
            <LogOut className="w-4 h-4 mr-1" />
            Thoát
          </Button>
        </div>

        {/* Order History Timeline */}
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-sm flex items-center gap-2 border-b border-[var(--border-color)] pb-2">
            <Package className="w-4 h-4 text-[var(--accent-primary)]" />
            Lịch Sử Đơn Hàng Nội Thất ({orders.length})
          </h4>

          {loading ? (
            <div className="text-xs text-[var(--text-muted)] py-4 text-center">Đang tải đơn hàng...</div>
          ) : orders.length === 0 ? (
            <div className="text-xs text-[var(--text-muted)] py-4 text-center">Bạn chưa có đơn hàng nào</div>
          ) : (
            <div className="flex flex-col gap-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-[var(--border-color)] p-3 rounded-lg bg-[var(--bg-surface)] flex flex-col gap-2 text-xs"
                >
                  <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-2">
                    <span className="font-mono font-bold text-[var(--accent-primary)]">
                      {order.order_number}
                    </span>
                    <Badge variant={order.status === 'DELIVERED' ? 'success' : 'info'}>
                      {order.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Ngày đặt: {new Date(order.created_at).toLocaleDateString('vi-VN')}</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
                        parseFloat(order.total_amount)
                      )}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 mt-1 bg-[var(--bg-secondary)] p-2 rounded">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-[11px]">
                        <span>{item.quantity}x {item.product_name}</span>
                        <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(parseFloat(item.unit_price))}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* GDPR Privacy & Erasure Section */}
        <div className="border-t border-[var(--border-color)] pt-4 flex flex-col gap-2">
          <h4 className="font-semibold text-xs text-[var(--status-error)] flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            Quyền Riêng Tư GDPR (Right to Erasure)
          </h4>
          <p className="text-[11px] text-[var(--text-muted)]">
            Theo quy định GDPR, bạn có quyền yêu cầu xóa toàn bộ thông tin cá nhân và ẩn danh hóa lịch sử giao dịch.
          </p>
          <Button variant="danger" size="sm" onClick={handleGdprErasure} className="w-full mt-1">
            Xóa Toàn Bộ Dữ Liệu Cá Nhân (GDPR)
          </Button>
        </div>
      </div>
    </Modal>
  );
};
