# Implementation Plan: Furniture E-Commerce Platform (Django + MySQL)

**Branch**: `main` | `001-furniture-ecommerce-platform` | **Date**: 2026-08-10 | **Spec**: [.specify/memory/spec.md](file:///D:/Website%20Python%20QLNT/.specify/memory/spec.md)

**Input**: Feature specification from `.specify/memory/spec.md` with Django + MySQL stack requirement.

---

## Summary

Kế hoạch triển khai kỹ thuật cho hệ thống Website Bán đồ Nội thất cao cấp. Nền tảng sử dụng kiến trúc tách biệt giữa **React + TypeScript (Frontend)** và **Django 5 REST Framework + MySQL 8.0 (Backend)**, tối ưu cho SEO (SSR/SSG), tốc độ phản hồi nhanh < 3s, bảo mật thanh toán PCI-DSS qua Stripe/PayPal và độ bao phủ kiểm thử đạt tối thiểu 80%.

---

## Technical Context

**Language/Version**: Python 3.11+ (Backend), TypeScript 5.0+ (Frontend)  
**Primary Dependencies**: Django 5.x, Django REST Framework, Pydantic, React 18, Tailwind CSS, Celery, Stripe Python SDK, PayPal REST SDK  
**Storage**: MySQL 8.0+ (InnoDB Engine), Redis 7.x (Caching & Session Store)  
**Testing**: Pytest & `pytest-cov` (Backend), Vitest/Jest (Frontend), Playwright (E2E)  
**Target Platform**: Web Browsers (Mobile-first 320px, 768px, 1024px, 1440px), Linux / Docker Containers  
**Project Type**: Full-Stack Decoupled Web Application  
**Performance Goals**: Page load < 3s, LCP < 2.5s, Python API p95 < 200ms  
**Constraints**: Initial JS chunk < 200KB, 80%+ test coverage trên critical paths, 99.9% Uptime SLA, HTTPS mandatory, Tokenized Payments (No raw card data stored), GDPR compliance  
**Scale/Scope**: 5 Milestones triển khai, 8 bảng MySQL cốt lõi, ~10k sản phẩm nội thất  

---

## Constitution Check

*GATE: All principles from [.specify/memory/constitution.md](file:///D:/Website%20Python%20QLNT/.specify/memory/constitution.md) verified and passed.*

| Principle | Compliance Status | Implementation Strategy |
| :--- | :--- | :--- |
| **I. Code Quality & Standards** | **PASSED** | React + TS (no `any`), Python Django + `mypy` strict typing, ESLint/Black, 80%+ Pytest/Vitest coverage |
| **II. User Experience & A11y** | **PASSED** | Mobile-first 4 breakpoints, SSR/SSG for SEO, LCP < 2.5s, WCAG 2.1 AA, Dark Mode support |
| **III. Performance Requirements** | **PASSED** | WebP/AVIF lazy loading, Bundle < 200KB per chunk, Redis API edge caching, 99.9% Uptime SLA |
| **IV. Security & Data Protection** | **PASSED** | HTTPS HSTS, Pydantic/Zod DTO validation, CSRF, Redis Rate Limiting, Stripe/PayPal Tokenization |
| **V. Testing Strategy** | **PASSED** | Unit, Integration, Playwright E2E (Checkout flow), Visual Regression testing |
| **VI. Development Workflow** | **PASSED** | Git Flow, Conventional Commits, GitHub Actions CI, Staging deployment |
| **VII. Data & Analytics** | **PASSED** | GDPR consent & erasure API, Google Analytics/Plausible (no PII), Sentry error monitoring |
| **VIII. Documentation** | **PASSED** | Auto-generated Swagger/OpenAPI, Component Storybook, Quickstart guide, ADRs |

---

## Project Structure

### Documentation & Design Artifacts
```text
.specify/memory/
├── plan.md              # File kế hoạch triển khai này
├── research.md          # Kết quả nghiên cứu & quyết định kiến trúc (Phase 0)
├── data-model.md        # Thiết kế MySQL Schema & Entities (Phase 1)
├── quickstart.md        # Hướng dẫn setup & các kịch bản kiểm thử E2E (Phase 1)
├── contracts/           # Đặc tả các REST API Interface Contracts (Phase 1)
│   ├── catalog-api.md
│   ├── cart-checkout-api.md
│   └── auth-api.md
├── spec.md              # Đặc tả hệ thống chuẩn hóa & 5 Milestones
└── constitution.md      # Hiến pháp dự án v1.1.0
```

### Source Code Layout (Repository Root)

```text
backend/                 # Django Python Backend
├── config/              # Django settings, WSGI/ASGI, URLs
│   ├── settings/        # base.py, dev.py, prod.py
│   └── urls.py
├── apps/
│   ├── authentication/  # User Auth & GDPR management
│   ├── catalog/         # Products, Categories & Search APIs
│   ├── cart/            # Cart management & Redis sync
│   ├── orders/          # Orders, MySQL DB Transaction & Inventory Lock
│   └── payments/        # Stripe & PayPal Python SDK Tokenized Payments
├── tests/
│   ├── unit/
│   └── integration/
├── manage.py
├── requirements.txt
└── Dockerfile

frontend/                # React TypeScript Frontend
├── src/
│   ├── components/      # Atomic UI components (Button, Modal, Card...)
│   ├── pages/           # Next.js / React SSR/SSG pages (Catalog, Product, Checkout)
│   ├── services/        # API Client DTOs & Fetchers
│   └── styles/          # Tailwind CSS / Design System Tokens
├── tests/
│   ├── unit/
│   └── e2e/             # Playwright E2E test scenarios
├── package.json
└── Storybook/

docker-compose.yml       # MySQL 8.0 + Redis 7.0 infrastructure services
```

---

## Complexity Tracking

> **No violations identified.** All architectural choices align directly with the project constitution and technical specification.

---

## Design Artifacts Generated (Phase 0 & Phase 1)

1. 📄 [**`research.md`**](file:///D:/Website%20Python%20QLNT/.specify/memory/research.md) — Phân tích & chốt công nghệ (Django 5, MySQL 8, React SSR/SSG, Redis, Stripe/PayPal).
2. 📄 [**`data-model.md`**](file:///D:/Website%20Python%20QLNT/.specify/memory/data-model.md) — Sơ đồ MySQL Schema (8 bảng: User, Category, Product, ProductImage, Cart, CartItem, Order, PaymentTransaction).
3. 📁 [**`contracts/`**](file:///D:/Website%20Python%20QLNT/.specify/memory/contracts/) — Contract chi tiết cho REST APIs (`catalog-api.md`, `cart-checkout-api.md`, `auth-api.md`).
4. 📄 [**`quickstart.md`**](file:///D:/Website%20Python%20QLNT/.specify/memory/quickstart.md) — Hướng dẫn cài đặt môi trường và các kịch bản kiểm thử E2E.
