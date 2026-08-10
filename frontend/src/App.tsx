import React, { useState } from 'react';

import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Modal } from './components/ui/Modal';
import { Drawer } from './components/ui/Drawer';
import { SkeletonLoader } from './components/ui/SkeletonLoader';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { ShoppingBag, Search, Sparkles, CheckCircle2 } from 'lucide-react';

export const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-surface)] border-b border-[var(--border-color)] px-4 py-3 shadow-[var(--shadow-sm)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-[var(--accent-primary)]" />
            <h1 className="text-xl font-bold font-serif tracking-tight">Nội Thất Cao Cấp</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="primary" size="sm" onClick={() => setIsDrawerOpen(true)}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Giỏ hàng (1)
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Showcase & Milestone 1 Design System Demo */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
        <section className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <Badge variant="info">Milestone 1: Core Foundation & Design System</Badge>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--text-primary)]">
              Kiến trúc Nền tảng Website Nội Thất Cao Cấp
            </h2>
            <p className="text-[var(--text-secondary)] text-sm md:text-base">
              Frontend được xây dựng bằng <strong>React 18 + TypeScript</strong> với bộ Design Tokens hỗ trợ 
              Dark Mode, tuân thủ WCAG 2.1 AA accessibility. Backend sử dụng <strong>Django 5 + MySQL 8.0</strong>.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--status-success)] font-medium mt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Cơ sở dữ liệu MySQL 8.0 & Redis 7.0 sẵn sàng trong Docker Compose</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
              Xem Demo Modal
            </Button>
            <Button variant="outline" onClick={() => setIsDrawerOpen(true)}>
              Mở Cart Drawer
            </Button>
          </div>
        </section>

        {/* UI Component Gallery */}
        <section className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold border-b border-[var(--border-color)] pb-2">
            Thư viện UI Components & Responsive Breakpoints
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <div className="flex flex-col gap-3">
                <Badge variant="success">Còn hàng trong kho</Badge>
                <h4 className="font-semibold text-base">Sofa Gỗ Sồi Bắc Âu</h4>
                <p className="text-xs text-[var(--text-muted)]">Kích thước: 220 x 85 x 75 cm | Chất liệu: Gỗ sồi tự nhiên</p>
                <div className="text-lg font-bold text-[var(--accent-primary)]">14.500.000 ₫</div>
                <Button variant="primary" size="sm">Thêm vào giỏ</Button>
              </div>
            </Card>

            <Card>
              <div className="flex flex-col gap-3">
                <Badge variant="warning">Sản phẩm sắp hết</Badge>
                <h4 className="font-semibold text-base">Bàn Ăn Gỗ Sồi 6 Ghế</h4>
                <p className="text-xs text-[var(--text-muted)]">Kích thước: 180 x 90 x 75 cm | Phong cách Scandinavian</p>
                <div className="text-lg font-bold text-[var(--accent-primary)]">18.900.000 ₫</div>
                <Button variant="secondary" size="sm">Xem chi tiết</Button>
              </div>
            </Card>

            <Card>
              <div className="flex flex-col gap-3">
                <span className="text-xs text-[var(--text-muted)]">Skeleton Loading State Demo</span>
                <SkeletonLoader height="120px" className="rounded-md" />
                <SkeletonLoader width="70%" height="1.25rem" />
                <SkeletonLoader width="40%" height="1rem" />
                <SkeletonLoader width="100%" height="2rem" className="mt-2" />
              </div>
            </Card>
          </div>
        </section>

        {/* Form Inputs Showcase */}
        <section className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-lg p-6 flex flex-col gap-4">
          <h3 className="text-base font-semibold">Form Input & Accessibility Standard</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Từ khóa tìm kiếm nội thất"
              placeholder="Nhập sofa, bàn ăn, giường ngủ..."
            />
            <Input
              label="Số điện thoại nhận hàng"
              placeholder="0987654321"
              helperText="Nhập số điện thoại để nhận thông báo trạng thái giao hàng"
            />
          </div>
        </section>
      </main>

      {/* Modal Dialog */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Xác nhận Kiến trúc Milestone 1">
        <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
          <p>Dự án đã sẵn sàng với bộ khung:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Frontend:</strong> React 18 + TypeScript + Vitest</li>
            <li><strong>Backend:</strong> Django 5 + DRF + Pytest + OpenAPI Swagger</li>
            <li><strong>Database:</strong> MySQL 8.0 + Redis 7.0 (Docker)</li>
          </ul>
          <div className="mt-4 flex justify-end">
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>Đã hiểu</Button>
          </div>
        </div>
      </Modal>

      {/* Cart Drawer */}
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Giỏ Hàng Nội Thất">
        <div className="flex flex-col gap-4">
          <div className="border border-[var(--border-color)] rounded-md p-3 flex gap-3 items-center">
            <div className="w-12 h-12 bg-[var(--bg-secondary)] rounded flex items-center justify-center font-bold text-xs">
              SOFA
            </div>
            <div className="flex-1">
              <h5 className="font-semibold text-sm">Sofa Gỗ Sồi Bắc Âu</h5>
              <div className="text-xs text-[var(--accent-primary)] font-bold">14.500.000 ₫</div>
            </div>
          </div>
          <div className="mt-auto border-t border-[var(--border-color)] pt-4 flex flex-col gap-3">
            <div className="flex justify-between font-semibold">
              <span>Tổng cộng:</span>
              <span className="text-[var(--accent-primary)]">14.500.000 ₫</span>
            </div>
            <Button variant="primary" className="w-full">Tiến hành Checkout</Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
