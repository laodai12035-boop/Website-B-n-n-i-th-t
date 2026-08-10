# 🛋️ Furniture E-Commerce Platform (Website Bán Đồ Nội Thất Cao Cấp)

Nền tảng Thương mại Điện tử Bán lẻ Đồ Nội Thất được xây dựng với kiến trúc tách biệt hiện đại giữa **React + TypeScript (Frontend)** và **Django 5 + MySQL 8.0 (Backend)**, đạt tốc độ tải trang dưới 3 giây, tối ưu SEO chuẩn SSR/SSG, bảo mật PCI-DSS qua Stripe/PayPal tokenization và tuân thủ các quy định về quyền riêng tư GDPR.

---

## 🛠️ Technology Stack Overview

- **Frontend**: React 18+, TypeScript 5+, Tailwind CSS / Design System Tokens, Storybook, Vite.
- **Backend**: Python 3.11+, Django 5.x, Django REST Framework, Pydantic, PyMySQL, Celery, `mypy`.
- **Database & Cache**: MySQL 8.0+ (InnoDB Engine, B-Tree Indexes), Redis 7.0 (Edge API Caching & Sessions).
- **Security & Payments**: Stripe Elements, PayPal REST SDK (Tokenized Payments), HTTPS HSTS, CSRF, Rate Limiting.
- **Testing & QA**: Pytest, Vitest, Playwright E2E, Sentry Python SDK, Lighthouse CI.

---

## 📋 System Architecture & Specifications

Tất cả đặc tả kỹ thuật và tài liệu thiết kế được lưu trữ trong thư mục `.specify/memory/`:

- 📜 [**Hiến Pháp Dự Án (Constitution v1.1.0)**](.specify/memory/constitution.md) — 8 nguyên tắc kỹ thuật cốt lõi và quản trị.
- 📐 [**Đặc Tả Chi Tiết & 5 Milestones (Spec.md)**](.specify/memory/spec.md) — Phân tích chi tiết yêu cầu & lộ trình.
- 🗺️ [**Kế Hoạch Triển Khai (Plan.md)**](.specify/memory/plan.md) — Kế hoạch tổng thể và cấu trúc codebase.
- 🗄️ [**Thiết Kế Cơ Sở Dữ Liệu MySQL (Data-Model.md)**](.specify/memory/data-model.md) — Sơ đồ ERD & 8 bảng MySQL với Indexes.
- 📁 [**Đặc Tả REST API Contracts**](.specify/memory/contracts/) — Specs API cho Catalog, Cart, Checkout & Auth.
- 📚 [**Architecture Decision Records (ADRs)**](docs/adr/) — Ghi nhận các quyết định kiến trúc lớn (`001`, `002`).

---

## 🚀 Quickstart & Local Development Setup

### 1. Khởi chạy Hạ tầng MySQL 8.0 & Redis 7.0 (Docker)
```bash
# Khởi tạo MySQL Server (Port 3306) và Redis (Port 6379)
docker-compose up -d
```

### 2. Khởi chạy Backend Django 5 (Python 3.11)
```bash
cd backend

# Tạo và kích hoạt virtual environment
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Cài đặt dependencies
pip install -r requirements.txt

# Chạy Database Migrations trên MySQL
python manage.py migrate

# Khởi chạy Django Server
python manage.py runserver 0.0.0.0:8000
```
- **API Health Check**: `http://localhost:8000/api/v1/health/`
- **Swagger OpenAPI Documentation**: `http://localhost:8000/swagger/`

### 3. Khởi chạy Frontend React TypeScript
```bash
cd frontend

# Cài đặt dependencies
npm install

# Chạy Dev Server
npm run dev
```
- **Storefront Web App**: `http://localhost:3000/`

---

## 🧪 Running Automated Tests

```bash
# Backend Pytest suite (Test coverage >= 80%)
cd backend
pytest --cov=.

# Frontend Vitest suite
cd frontend
npm run test

# End-to-End Playwright test suite
cd frontend
npx playwright test tests/e2e/checkout.spec.ts
```

---

## 🎯 5 Milestones Roadmap Progress

- [x] **Milestone 1**: Core Foundation, Python Backend & MySQL Setup
- [x] **Milestone 2**: Product Catalog, MySQL Indexing & Search Engine (SSR/SSG)
- [x] **Milestone 3**: Shopping Cart, Order Transactions & Secure Payments
- [x] **Milestone 4**: User Accounts, Order Management & Data Privacy (GDPR)
- [x] **Milestone 5**: QA, Security Hardening & Launch Readiness

---

## 📄 License
Dự án được bảo hộ bản quyền bởi **Nội Thất Cao Cấp © 2026**. Tất cả các quyền được bảo lưu.
