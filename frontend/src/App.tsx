import React, { useState } from 'react';
import { CatalogPage } from './pages/CatalogPage';
import { Button } from './components/ui/Button';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { ShoppingBag, Sparkles, PhoneCall } from 'lucide-react';
import { Drawer } from './components/ui/Drawer';

export const App: React.FC = () => {
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Top Banner Announcement */}
      <div className="bg-[var(--accent-primary)] text-white text-xs font-medium py-1.5 px-4 text-center">
        🎉 Giảm ngay 10% cho đơn hàng nội thất phòng khách đầu tiên | Hotline tư vấn: 1900 8888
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
            <Button variant="primary" size="sm" onClick={() => setIsCartDrawerOpen(true)}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Giỏ hàng (1)
            </Button>
          </div>
        </div>
      </header>

      {/* Main Catalog View */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        <div className="mb-6 flex flex-col gap-1">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--text-primary)]">
            Bộ Sưu Tập Nội Thất Sang Trọng
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Khám phá sofa phòng khách, bàn ăn gỗ sồi, giường ngủ thiết kế tinh tế đạt chuẩn chất lượng quốc tế.
          </p>
        </div>

        {/* Milestone 2 Catalog Component */}
        <CatalogPage />
      </main>

      {/* Cart Side Drawer */}
      <Drawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        title="Giỏ Hàng Nội Thất Của Bạn"
      >
        <div className="flex flex-col gap-4 h-full">
          <div className="border border-[var(--border-color)] rounded-md p-3 flex gap-3 items-center">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=200&q=80"
              alt="Sofa Gỗ Sồi"
              className="w-14 h-14 object-cover rounded"
            />
            <div className="flex-1">
              <h5 className="font-semibold text-sm">Sofa Gỗ Sồi Bắc Âu</h5>
              <div className="text-xs text-[var(--accent-primary)] font-bold mt-1">14.500.000 ₫</div>
            </div>
          </div>

          <div className="mt-auto border-t border-[var(--border-color)] pt-4 flex flex-col gap-3">
            <div className="flex justify-between font-semibold text-sm">
              <span>Tạm tính:</span>
              <span className="text-[var(--accent-primary)] font-bold">14.500.000 ₫</span>
            </div>
            <Button variant="primary" className="w-full">
              Tiến hành Thanh toán
            </Button>
          </div>
        </div>
      </Drawer>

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
