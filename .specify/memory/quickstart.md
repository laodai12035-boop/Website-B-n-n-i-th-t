# Quickstart & Verification Guide: Furniture E-Commerce Platform

**Feature Context**: Furniture E-Commerce Platform Setup & E2E Validation  
**Tech Stack**: Django 5.x + MySQL 8.0 + React 18 (TypeScript) + Redis  
**Created**: 2026-08-10  

---

## 🚀 Environment Setup Instructions

### 1. Prerequisites
- **Python**: 3.11 or higher
- **Node.js**: v18.x or higher
- **Docker & Docker Compose**: Installed and running (for MySQL 8.0 & Redis)

---

### 2. Infrastructure Services Setup (MySQL & Redis)
Chạy MySQL và Redis local container:
```bash
# Khởi chạy MySQL 8.0 (Port 3306) và Redis 7.0 (Port 6379)
docker-compose up -d
```

Xác nhận kết nối MySQL:
```bash
docker exec -it furniture_mysql mysql -u root -p -e "SHOW DATABASES;"
```

---

### 3. Backend Setup (Django REST API)
```bash
# 1. Di chuyển vào thư mục backend
cd backend

# 2. Tạo và kích hoạt môi trường ảo Python
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# 3. Cài đặt thư viện phụ thuộc
pip install -r requirements.txt

# 4. Chạy Database Migrations trên MySQL
python manage.py migrate

# 5. Tạo Superuser Admin
python manage.py createsuperuser

# 6. Khởi chạy Django Development Server
python manage.py runserver 0.0.0.0:8000
```
- Django API sẽ khả dụng tại: `http://localhost:8000/api/v1/`
- Swagger OpenAPI Docs tại: `http://localhost:8000/swagger/`

---

### 4. Frontend Setup (React + TypeScript)
```bash
# 1. Di chuyển vào thư mục frontend
cd frontend

# 2. Cài đặt dependencies
npm install

# 3. Khởi chạy Dev Server
npm run dev
```
- React Frontend sẽ khả dụng tại: `http://localhost:3000/`

---

## 🧪 Runnable Validation Scenarios (End-to-End Proof)

### Scenario 1: Execute Automated Tests (Unit & Integration)
```bash
# Chạy Backend Pytest suite (đảm bảo >= 80% coverage)
cd backend
pytest --cov=. --cov-report=term-missing

# Chạy Frontend Vitest suite
cd frontend
npm run test
```

---

### Scenario 2: E2E Checkout Flow Verification (Playwright)
Chạy E2E test cho luồng tìm kiếm -> thêm giỏ hàng -> checkout với Stripe test token:
```bash
cd frontend
npx playwright test tests/e2e/checkout.spec.ts
```

---

### Scenario 3: Manual End-to-End Acceptance Test
1. **Catalog & Search**:
   - Truy cập `http://localhost:3000/catalog/`
   - Chọn bộ lọc "Sofa phòng khách" -> Kiểm tra danh sách hiển thị với ảnh WebP và giá tiền format VND.
2. **Add to Cart**:
   - Click "Thêm vào giỏ" -> Kiểm tra Drawer/Badge giỏ hàng tăng số lượng.
3. **Checkout with Payment Token**:
   - Chuyển sang trang `/checkout`
   - Nhập thông tin người nhận và sử dụng Stripe Test Card `4242 4242 4242 4242`
   - Nhấn "Thanh toán & Đặt hàng".
4. **Order Confirmation in MySQL**:
   - Kiểm tra màn hình trả về mã đơn hàng `ORD-YYYYMMDD-XXXX`.
   - Chạy SQL query kiểm tra record đơn hàng đã được tạo trong MySQL:
     ```sql
     SELECT order_number, status, payment_status, total_amount FROM orders_order ORDER BY id DESC LIMIT 1;
     ```
