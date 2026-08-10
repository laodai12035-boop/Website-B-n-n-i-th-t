import React, { useEffect, useState } from 'react';
import { CatalogPage } from './pages/CatalogPage';
import { Button } from './components/ui/Button';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { ShoppingBag, Sparkles, PhoneCall, User as UserIcon, LogIn } from 'lucide-react';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { OrderSuccessModal } from './components/checkout/OrderSuccessModal';
import { AuthModal } from './components/auth/AuthModal';
import { CustomerDashboardModal } from './components/auth/CustomerDashboardModal';
import { CookieConsentBanner } from './components/gdpr/CookieConsentBanner';
import {
  CartState,
  OrderConfirmationData,
  CheckoutPayload,
  getLocalCart,
  addToCart,
  removeCartItem,
  submitCheckout,
} from './services/cartService';
import {
  UserProfile,
  getStoredUser,
  logoutUser,
} from './services/authService';
import { ProductListItem } from './services/catalogService';

export const App: React.FC = () => {
  const [cart, setCart] = useState<CartState>(getLocalCart());
  const [user, setUser] = useState<UserProfile | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmationData | null>(null);

  useEffect(() => {
    setCart(getLocalCart());
    setUser(getStoredUser());
  }, []);

  const handleAddToCart = async (product: ProductListItem) => {
    const updated = await addToCart(product, 1);
    setCart(updated);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = async (productId: number, quantity: number) => {
    if (quantity <= 0) {
      const item = cart.items.find((i) => i.product.id === productId);
      if (item) {
        const updated = await removeCartItem(item.id);
        setCart(updated);
      }
    } else {
      const item = cart.items.find((i) => i.product.id === productId);
      if (item) {
        const updated = await addToCart(item.product, quantity - item.quantity);
        setCart(updated);
      }
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    const updated = await removeCartItem(itemId);
    setCart(updated);
  };

  const handleCheckoutSubmit = async (payload: CheckoutPayload) => {
    const orderData = await submitCheckout(payload);
    setConfirmedOrder(orderData);
    setCart(getLocalCart());
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Top Announcement Banner */}
      <div className="bg-[var(--accent-primary)] text-white text-xs font-medium py-1.5 px-4 text-center">
        🎉 Giảm ngay 10% cho đơn hàng nội thất phòng khách đầu tiên | Miễn phí giao hàng đơn từ 20.000.000 ₫
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-surface)] border-b border-[var(--border-color)] px-4 py-3 shadow-[var(--shadow-sm)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-[var(--accent-primary)]" />
            <h1 className="text-xl font-bold font-serif tracking-tight">Nội Thất Cao Cấp</h1>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Auth / Account Portal Button */}
            {user ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDashboardOpen(true)}
                title="Quản lý trang cá nhân & Đơn hàng"
              >
                <UserIcon className="w-4 h-4 mr-1.5 text-[var(--accent-primary)]" />
                {user.full_name || user.email.split('@')[0]}
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setIsAuthOpen(true)}>
                <LogIn className="w-4 h-4 mr-1.5" />
                Đăng Nhập
              </Button>
            )}

            {/* Shopping Cart Trigger */}
            <Button variant="primary" size="sm" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="w-4 h-4 mr-1.5" />
              Giỏ hàng ({cart.total_items})
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        <div className="mb-6 flex flex-col gap-1">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--text-primary)]">
            Bộ Sưu Tập Nội Thất Sang Trọng
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Khám phá sofa phòng khách, bàn ăn gỗ sồi, giường ngủ thiết kế tinh tế đạt chuẩn chất lượng quốc tế.
          </p>
        </div>

        {/* Milestone 2, 3 & 4 Catalog Component */}
        <CatalogPage />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal Form */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onSubmit={handleCheckoutSubmit}
      />

      {/* Order Confirmation Modal */}
      <OrderSuccessModal
        isOpen={!!confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        order={confirmedOrder}
      />

      {/* Auth Modal (Login / Register) */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(u) => setUser(u)}
      />

      {/* Customer Dashboard Portal */}
      {user && (
        <CustomerDashboardModal
          isOpen={isDashboardOpen}
          onClose={() => setIsDashboardOpen(false)}
          user={user}
          onLogout={handleLogout}
        />
      )}

      {/* GDPR Cookie Consent Banner */}
      <CookieConsentBanner />

      {/* Footer */}
      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-color)] py-8 mt-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--text-muted)]">
          <p>© 2026 Nội Thất Cao Cấp. Tất cả quyền được bảo lưu. Powered by Django 5 + MySQL 8 + React TS.</p>
          <div className="flex gap-4">
            <a href="#terms" className="hover:underline">Điều khoản dịch vụ</a>
            <a href="#privacy" className="hover:underline">Chính sách bảo mật GDPR</a>
            <a href="#contact" className="hover:underline flex items-center gap-1">
              <PhoneCall className="w-3 h-3" /> Hỗ trợ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
