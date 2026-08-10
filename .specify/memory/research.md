# Research & Technical Decisions: Furniture E-Commerce Platform (Django + MySQL)

**Feature Context**: Furniture E-Commerce Platform Implementation  
**Created**: 2026-08-10  
**Status**: Completed  

---

## 1. Backend Framework Choice

### Decision
Sử dụng **Django 5.x** kết hợp với **Django REST Framework (DRF)** trên nền **Python 3.11+**.

### Rationale
- **Bảo mật mặc định (Built-in Security)**: Django cung cấp cơ chế chống SQL Injection (thông qua ORM), CSRF Protection, Clickjacking và XSS mặc định ở tầng framework.
- **ORM mạnh mẽ hỗ trợ MySQL**: Django ORM quản lý Schema, Migrations, DB Connection Pool và hỗ trợ các tính năng mã hóa/đánh chỉ mục MySQL 8.0 rất mượt mà.
- **Django Admin & Auth Ecosystem**: Cung cấp sẵn bảng điều khiển Admin cho quản trị viên cập nhật danh mục/sản phẩm nội thất, cùng hệ thống xác thực user vững chắc.
- **Strict Typing**: Kết hợp `mypy` và `django-stubs` / `pydantic` để đảm bảo 100% type safety trên Python.

### Alternatives Considered
- *FastAPI*: Rất nhanh và hỗ trợ async tốt, tuy nhiên thiếu sẵn Django Admin & hệ thống quản trị dữ liệu tích hợp sẵn, đòi hỏi nhiều thời gian kết nối các thư viện rời rạc.
- *Flask*: Quá nhỏ gọn, thiếu hệ thống ORM & Migration mặc định.

---

## 2. Database Engine & Migration Strategy

### Decision
Sử dụng **MySQL 8.0+** (InnoDB Engine) với **Django Native Migrations** và connection pooling.

### Rationale
- **Tuân thủ ACID & Locking**: Hỗ trợ MySQL DB Transactions (`START TRANSACTION`, `SELECT FOR UPDATE`) để khóa số lượng kho sản phẩm nội thất khi thanh toán, chống race condition.
- **Tối ưu chỉ mục (Indexing)**: Tạo B-Tree Indexes trên các cột thường xuyên tìm kiếm như `slug`, `category_id`, `price`, `status`, `created_at`.
- **Hỗ trợ kiểu JSON**: MySQL 8.0 hỗ trợ native JSON column cho dữ liệu biến động như thuộc tính chi tiết sản phẩm (Kích thước, Chất liệu, Xuất xứ) và địa chỉ giao hàng.

### Alternatives Considered
- *PostgreSQL*: Rất tốt nhưng người dùng đã chốt kiến trúc chuẩn MySQL 8.0.
- *MongoDB*: Không phù hợp cho hệ thống tài chính/đơn hàng cần tính toàn vẹn giao dịch ACID cao giữa nhiều bảng liên kết.

---

## 3. Frontend Framework & SEO Rendering Strategy

### Decision
Sử dụng **React 18+** với **TypeScript** và giải pháp **SSR/SSG (Server-Side Rendering / Static Site Generation)**.

### Rationale
- **Tối ưu SEO**: Các trang danh mục và chi tiết sản phẩm nội thất cần được render trước HTML để Googlebot index tốt nhất.
- **Tốc độ tải trang (Core Web Vitals)**: Đảm bảo LCP < 2.5s, Page Load < 3s và bundle size < 200KB per chunk.
- **Design System & Dark Mode**: Xây dựng UI Component Library đạt tiêu chuẩn WCAG 2.1 AA accessibility và dễ dàng chuyển đổi Dark Mode.

### Alternatives Considered
- *Pure Client-Side SPA (Vite React)*: Gặp hạn chế về SEO do không render trước HTML cho web crawler.
- *Django HTML Templates*: Giao diện ít mượt mà hơn, khó tái sử dụng component UI phức tạp trên di động.

---

## 4. Caching & Background Processing

### Decision
Sử dụng **Redis 7.x** làm Caching layer & Session Store, kết hợp **Celery** cho Background Tasks.

### Rationale
- **Edge Caching**: Cache kết quả tìm kiếm/danh mục sản phẩm ít thay đổi trên Redis để đạt tốc độ phản hồi Python API < 100ms.
- **Background Jobs**: Gửi email xác nhận đơn hàng, tạo file hóa đơn PDF, đồng bộ analytics được Celery xử lý bất đồng bộ mà không chặn HTTP response thread.

---

## 5. Secure Payment Gateway Integration

### Decision
Sử dụng **Stripe Elements / Python SDK** và **PayPal REST SDK** theo cơ chế **Tokenization**.

### Rationale
- **PCI-DSS Compliance**: Frontend nhận token thanh toán từ Stripe/PayPal và gửi về Django API. Django API gọi Stripe/PayPal REST API để hoàn tất giao dịch mà **tuyệt đối không chạm vào hay lưu trữ thông tin thẻ thô (raw card data)** trên server/MySQL.

---

## Conclusion

Tất cả các câu hỏi kỹ thuật ("NEEDS CLARIFICATION") đã được giải quyết hoàn toàn. Kiến trúc hệ thống với **Django 5 + MySQL 8 + React TypeScript + Redis** sẵn sàng cho bước thiết kế Data Model và API Contracts.
