# Platform Specification: Furniture E-Commerce Website (Website Bán Đồ Nội Thất)

**Branch**: `main` | `001-furniture-ecommerce-platform`  
**Created**: 2026-08-10 | **Last Updated**: 2026-08-10  
**Status**: Standardized & Updated Tech Stack (Python + MySQL)  
**Tech Stack**: React + TypeScript (Frontend), Python (FastAPI / Django REST), MySQL 8.0 (Database), Redis (Caching)  
**Input**: Cập nhật công nghệ theo Hiến pháp v1.1.0 và Yêu cầu kiến trúc Python + MySQL.

---

## 🏗️ Architecture & Technology Stack Overview

- **Frontend**: React + TypeScript, Tailwind CSS / Vanilla CSS, Storybook, Vite / Next.js (SSR/SSG).
- **Backend**: Python 3.11+ (FastAPI hoặc Django REST Framework), Pydantic (Schema Validation), Pytest, `mypy` (Strict Typing).
- **Database**: MySQL 8.0+ (InnoDB Engine), ORM (SQLAlchemy / Django ORM), Alembic / Django Migrations, Connection Pooling (DBUtils / SQLAlchemy Pool).
- **Caching & Queue**: Redis (Edge API Response Caching & Session Storage), Celery (Background Tasks, Mail Sending).
- **Security & Payments**: Stripe Python SDK, PayPal REST SDK, OAuth2 + JWT Auth, bcrypt, Rate Limiting (slowapi / Redis).
- **Testing & Monitoring**: Pytest (Backend Unit/Integration), Vitest/Jest (Frontend Unit), Playwright/Cypress (E2E), Sentry Python SDK, Lighthouse CI.

---

## 📌 Executive Summary & Milestone Roadmap

Dự án phát triển Website Bán đồ Nội thất cao cấp với kiến trúc Backend tách biệt sử dụng **Python** và cơ sở dữ liệu **MySQL**, đảm bảo tốc độ phản hồi nhanh dưới 3 giây, đạt 99.9% Uptime SLA và tuân thủ các chuẩn an toàn thông tin PCI-DSS, GDPR.

Lộ trình triển khai được chia thành **5 Milestones nối tiếp**:

```
[Milestone 1: Core Foundation, Python Backend & MySQL Setup]
       │
       ▼
[Milestone 2: Product Catalog, MySQL Indexing & Search Engine]
       │
       ▼
[Milestone 3: Shopping Cart, Order Transactions & Secure Payments]
       │
       ▼
[Milestone 4: User Authentication, Account Dashboard & GDPR]
       │
       ▼
[Milestone 5: QA (80% Coverage), Security Hardening & Launch]
```

---

## 🎯 Detailed Milestones Breakdown

### 🚩 Milestone 1: Core Foundation, Python Backend & MySQL Setup
**Mục tiêu**: Thiết lập khung dự án Frontend (React + TypeScript) & Backend (Python), cấu hình cơ sở dữ liệu MySQL, quy chuẩn code và pipeline CI/CD.
- **Hạng mục công việc**:
  - **1.1 Project & Repository Setup**: Khởi tạo mono/multi-repo cho Frontend (React + TS) và Backend Python (FastAPI/Django).
  - **1.2 Database & Migration Scaffold**: Thiết lập MySQL 8.0 qua Docker Compose, cấu hình ORM (SQLAlchemy/Django ORM), Alembic migrations và DB connection pool.
  - **1.3 Code Quality Gates**: Cấu hình ESLint/Prettier (Frontend) và Black/Ruff/mypy (Python Backend), thiết lập GitHub Actions CI pipeline.
  - **1.4 UI Design System & Dark Mode**: Bảng màu, typography, spacing, atomic UI components, Dark Mode toggle và WCAG 2.1 AA accessibility.
  - **1.5 Storybook & Swagger**: Cấu hình Storybook cho UI components và FastAPI/Swagger UI tự động sinh OpenAPI spec cho Python APIs.

### 🚩 Milestone 2: Product Catalog, MySQL Indexing & Search Engine (SSR/SSG)
**Mục tiêu**: Xây dựng APIs và giao diện danh mục, chi tiết sản phẩm tối ưu SEO, tìm kiếm nhanh và truy vấn MySQL được đánh chỉ mục (Index) tối ưu.
- **Hạng mục công việc**:
  - **2.1 Python Catalog REST APIs**: Xây dựng CRUD APIs cho Categories, Products, Attributes (Kích thước, Chất liệu, Màu sắc).
  - **2.2 MySQL Schema & Indexing**: Thiết lập bảng MySQL (`products`, `categories`, `product_images`, `attributes`) với Indexes trên `slug`, `category_id`, `price`, `status`.
  - **2.3 SSR/SSG & WebP Gallery**: Client rendering SSR/SSG cho SEO, bộ sưu tập ảnh sản phẩm định dạng WebP/AVIF với responsive srcset.
  - **2.4 Search & Multi-criteria Filtering**: Tìm kiếm từ khóa và lọc đa tiêu chí (Giá, Chất liệu, Kích thước) tối ưu truy vấn SQL (tránh N+1 query).

### 🚩 Milestone 3: Shopping Cart, Order Transactions & Secure Payments
**Mục tiêu**: Xử lý giỏ hàng, quy trình đặt hàng an toàn với DB Transaction trong MySQL và tích hợp thanh toán Stripe / PayPal Python SDK.
- **Hạng mục công việc**:
  - **3.1 Cart API & State Management**: Giỏ hàng lưu trữ đồng bộ giữa Client và Redis/MySQL Session Storage.
  - **3.2 Transactional Order Creation**: Python Backend xử lý tạo đơn hàng với MySQL DB Transaction (`START TRANSACTION`, kho hàng `SELECT FOR UPDATE` tránh race condition khi hết hàng).
  - **3.3 Stripe / PayPal Integration**: Tích hợp Stripe Elements & PayPal SDK qua Python Backend sử dụng Payment Tokens (PCI-DSS compliant, không lưu thẻ trên server).
  - **3.4 API Security**: Bắt buộc HTTPS, anti-CSRF tokens, Rate Limiting trên Python APIs bằng Redis.

### 🚩 Milestone 4: User Authentication, Account Dashboard & GDPR
**Mục tiêu**: Hệ thống xác thực người dùng an toàn, trang quản lý cá nhân, lịch sử đơn hàng và tuân thủ GDPR.
- **Hạng mục công việc**:
  - **4.1 Authentication System**: Đăng ký, Đăng nhập (JWT access/refresh tokens, mã hóa password bằng bcrypt/Argon2 trong Python).
  - **4.2 Customer Dashboard APIs**: APIs lấy danh sách đơn hàng, chi tiết trạng thái giao hàng, quản lý sổ địa chỉ giao hàng trong MySQL.
  - **4.3 GDPR & Privacy Controls**: Banner đồng ý Cookie (Cookie Consent), Python endpoint phục vụ quyền xuất/xóa dữ liệu người dùng (`Right to erasure`).
  - **4.4 Telemetry & Analytics**: Tích hợp Google Analytics / Plausible tracking không gửi PII người dùng.

### 🚩 Milestone 5: QA (80% Coverage), Security Hardening & Launch Readiness
**Mục tiêu**: Kiểm thử tự động toàn diện, đánh giá an ninh bảo mật, giám sát thời gian thực và sẵn sàng phát hành Production.
- **Hạng mục công việc**:
  - **5.1 Automated Testing**: Đạt **>= 80% Test Coverage** với Pytest (Backend API/Services) và Vitest/Jest (Frontend).
  - **5.2 E2E & Visual Testing**: Kiểm thử tự động E2E (Playwright/Cypress) luồng mua hàng và Visual Regression Testing cho UI.
  - **5.3 Real-time Monitoring & Logging**: Tích hợp Sentry Python SDK ghi nhận lỗi runtime, Lighthouse CI đo lường Core Web Vitals (<2.5s LCP).
  - **5.4 Production Deployment & Backup**: Triển khai Production 99.9% Uptime SLA, cấu hình MySQL Auto-backup (Daily/Weekly snapshots & Point-in-time recovery).

---

## 👤 User Scenarios & Prioritized User Stories

### User Story 1 - Khám phá Catalog & Chi tiết sản phẩm Nội thất (Priority: P1)
Khách hàng truy cập trang web từ di động/máy tính có thể xem danh mục sản phẩm đồ nội thất, ảnh sắc nét WebP, thông số kích thước và chất liệu với dữ liệu tải từ Python REST APIs & MySQL.
- **Why this priority**: Cốt lõi của website thương mại điện tử nội thất.
- **Independent Test**: Test độc lập khả năng render SSR/SSG, tốc độ tải ảnh WebP < 2.5s LCP, và Python API response time < 100ms với MySQL indexed query.

---

### User Story 2 - Mua hàng & Thanh toán Secure Payment qua Python Backend (Priority: P1)
Khách hàng chọn sản phẩm nội thất, thêm vào giỏ hàng, nhập địa chỉ và thanh toán qua Stripe/PayPal an toàn.
- **Why this priority**: Tạo ra doanh thu trực tiếp cho nền tảng.
- **Independent Test**: Test luồng mua hàng -> Python Backend gọi MySQL Transaction khóa tồn kho -> Xử lý payment token Stripe -> Tạo đơn hàng thành công.

---

### User Story 3 - Tìm kiếm & Lọc sản phẩm Nội thất đa tiêu chí (Priority: P2)
Khách hàng tìm bàn ăn gỗ sồi kích thước 1.8m trong khoảng giá từ 5-10 triệu.
- **Why this priority**: Tăng trải nghiệm và tỷ lệ chuyển đổi khi số lượng mặt hàng lớn.
- **Independent Test**: Truy vấn bộ lọc trả về kết quả chính xác từ MySQL DB dưới 300ms.

---

### User Story 4 - Quản lý Tài khoản & Theo dõi Đơn hàng (Priority: P2)
Khách hàng đăng nhập vào dashboard cá nhân kiểm tra tiến độ giao hàng nội thất.
- **Why this priority**: Xây dựng uy tín và chăm sóc khách hàng sau bán.
- **Independent Test**: Đăng nhập JWT -> Lấy thông tin order history từ MySQL -> Hiển thị trạng thái giao hàng.

---

### User Story 5 - Accessibility, Dark Mode & Cookie Consent (Priority: P3)
Khách hàng chuyển đổi Dark Mode, tăng font size và quản lý quyền riêng tư GDPR.
- **Why this priority**: Đảm bảo tuân thủ truy cập WCAG 2.1 AA và pháp lý quốc tế.
- **Independent Test**: Chuyển đổi Dark mode & chấp thuận Cookie banner lưu trữ trạng thái hợp lệ.

---

## 🛠️ Functional & Non-Functional Requirements

### 1. Functional Requirements (FRs)
- **FR-CAT-01**: Python Backend PHẢI cung cấp REST APIs hỗ trợ phân cấp danh mục sản phẩm (Phòng khách, Phòng ngủ, Phòng ăn, Office).
- **FR-CAT-02**: MySQL Database PHẢI lưu trữ đầy đủ thuộc tính sản phẩm (SKU, dimensions, material, stock, status, images).
- **FR-CART-01**: Giỏ hàng PHẢI hỗ trợ đồng bộ giữa Redis session và MySQL database cho người dùng đã đăng nhập.
- **FR-ORD-01**: Python Backend PHẢI dùng MySQL DB Transaction để đảm bảo tính nguyên tố (ACID) khi trừ kho và tạo đơn hàng.
- **FR-PAY-01**: Python Backend PHẢI xử lý thanh toán qua Stripe/PayPal Python SDK dựa trên Payment Token (PCI-DSS compliant).
- **FR-AUTH-01**: Python Backend PHẢI mã hóa mật khẩu bằng `bcrypt`/`argon2`, cấp phát JWT Access & Refresh Token.
- **FR-GDPR-01**: Hệ thống PHẢI có API phục vụ việc xóa hoặc ẩn thông tin cá nhân trong MySQL theo yêu cầu GDPR.

### 2. Non-Functional Requirements (NFRs)
- **NFR-QUAL-01**: Codebase Frontend (React + TS), Backend (Python 3.11+ với mypy strict typing). Test coverage >= 80% (Pytest + Vitest).
- **NFR-PERF-01**: Page load < 3s, LCP < 2.5s. Python API response time < 200ms cho 95% requests nhờ MySQL Indexes & Redis caching.
- **NFR-SEC-01**: HTTPS only, anti-CSRF, Input validation với Pydantic/Zod để phòng chống SQL Injection & XSS. Rate limiting qua Redis.
- **NFR-A11Y-01**: Đạt WCAG 2.1 AA, hỗ trợ Dark Mode và tùy chỉnh Font Size.
- **NFR-SLA-01**: Production deployment cam kết 99.9% Uptime SLA.

---

## 📊 MySQL Database Schema & Key Entities Overview

- **`users`**: `id` (BIGINT AUTO_INCREMENT PK), `email` (VARCHAR UNIQUE), `password_hash` (VARCHAR), `full_name` (VARCHAR), `phone` (VARCHAR), `role` (ENUM), `created_at` (DATETIME).
- **`categories`**: `id` (INT PK), `name` (VARCHAR), `slug` (VARCHAR UNIQUE INDEX), `parent_id` (INT FK NULL), `image_url` (VARCHAR).
- **`products`**: `id` (BIGINT PK), `sku` (VARCHAR UNIQUE), `name` (VARCHAR), `slug` (VARCHAR UNIQUE INDEX), `description` (TEXT), `material` (VARCHAR), `dimensions` (VARCHAR), `price` (DECIMAL 12,2 INDEX), `stock_quantity` (INT), `status` (ENUM INDEX), `category_id` (INT FK INDEX), `created_at` (DATETIME).
- **`product_images`**: `id` (BIGINT PK), `product_id` (BIGINT FK INDEX), `image_url` (VARCHAR), `is_primary` (BOOLEAN).
- **`carts` / `cart_items`**: `id` (BIGINT PK), `user_id` (BIGINT FK NULL INDEX), `session_id` (VARCHAR INDEX), `product_id` (BIGINT FK), `quantity` (INT).
- **`orders`**: `id` (BIGINT PK), `order_number` (VARCHAR UNIQUE INDEX), `user_id` (BIGINT FK INDEX), `status` (ENUM INDEX), `total_amount` (DECIMAL 12,2), `shipping_address` (JSON/TEXT), `payment_status` (ENUM), `created_at` (DATETIME INDEX).
- **`order_items`**: `id` (BIGINT PK), `order_id` (BIGINT FK INDEX), `product_id` (BIGINT FK), `unit_price` (DECIMAL 12,2), `quantity` (INT).
- **`payment_transactions`**: `id` (BIGINT PK), `order_id` (BIGINT FK INDEX), `provider` (ENUM: STRIPE, PAYPAL), `transaction_token` (VARCHAR), `amount` (DECIMAL 12,2), `status` (ENUM), `created_at` (DATETIME).

---

## 📈 Success Criteria & Verification Metrics

- **SC-001**: 100% Python REST API endpoints đạt thời gian phản hồi p95 < 200ms với MySQL database.
- **SC-002**: Tỷ lệ bao phủ kiểm thử (Test Coverage) >= 80% cho cả Python Backend (Pytest) và React Frontend (Vitest).
- **SC-003**: 0% lỗ hổng SQL Injection, XSS hay lộ thông tin thẻ (PCI-DSS & OWASP Top 10 verified).
- **SC-004**: Điểm Google Lighthouse Mobile Performance >= 90, LCP < 2.5s.
- **SC-005**: 100% APIs được sinh tự động Swagger/OpenAPI documentation.

---

## 📝 Assumptions & Scope Boundaries

- **In-Scope**: Website e-commerce khách hàng (Storefront), Python REST API Backend, Cơ sở dữ liệu MySQL 8.0, Thanh toán Stripe/PayPal, Quản lý đơn hàng người dùng.
- **Out-of-Scope v1**: Mobile native apps, Mô hình 3D AR/VR không gian phòng.
- **Giả định**: Hạ tầng triển khai hỗ trợ Docker containerization cho Python (FastAPI/Django) và MySQL Server / AWS RDS for MySQL.
