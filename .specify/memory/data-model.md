# Data Model & MySQL Schema Design: Furniture E-Commerce Platform

**Feature Context**: Furniture E-Commerce Platform Implementation  
**Target DB**: MySQL 8.0+ (InnoDB Engine, UTF8MB4 Character Set)  
**ORM**: Django ORM (Python 3.11+)  
**Created**: 2026-08-10  

---

## 📐 Entity Relationship Diagram Overview (Conceptual)

```
[User] 1 ──── N [Order] 1 ──── N [OrderItem] N ──── 1 [Product]
  │               │                                       │
  │               └─── 1 ──── N [PaymentTransaction]      │
  │                                                       │
  └─── 1 ──── 1 [Cart] 1 ──── N [CartItem] N ─────────────┘
                                                          │
[Category] 1 ─────────────────────────────── N ───────────┘
    │                                                     │
    └── 1 (parent) ── N (children)                        └── 1 ── N [ProductImage]
```

---

## 🗄️ Entities & MySQL Table Definitions

### 1. User (`users_user`)
Mô hình người dùng mở rộng từ Django `AbstractUser`.

| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL, INDEX | Email đăng nhập |
| `password` | VARCHAR(255) | NOT NULL | Mật khẩu mã hóa (bcrypt/argon2) |
| `first_name` | VARCHAR(150) | NOT NULL | Tên |
| `last_name` | VARCHAR(150) | NOT NULL | Họ |
| `phone` | VARCHAR(20) | NULL | Số điện thoại liên hệ |
| `role` | VARCHAR(20) | NOT NULL, DEFAULT 'CUSTOMER' | Enum: `CUSTOMER`, `STAFF`, `ADMIN` |
| `is_active` | BOOLEAN | DEFAULT TRUE | Trạng thái tài khoản |
| `is_staff` | BOOLEAN | DEFAULT FALSE | Quyền truy cập Django Admin |
| `date_joined` | DATETIME | NOT NULL, INDEX | Ngày tạo tài khoản |

- **Indexes**: `idx_user_email` (`email`), `idx_user_created` (`date_joined`).

---

### 2. Category (`catalog_category`)
Danh mục sản phẩm nội thất phân cấp (Phòng khách, Bàn ghế, Sofa, Bed, Office).

| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `name` | VARCHAR(100) | NOT NULL | Tên danh mục (ví dụ: "Sofa phòng khách") |
| `slug` | VARCHAR(120) | UNIQUE, NOT NULL, INDEX | Đường dẫn SEO friendly |
| `description` | TEXT | NULL | Mô tả chi tiết danh mục |
| `image_url` | VARCHAR(500) | NULL | URL ảnh danh mục (WebP) |
| `parent_id` | INT | FOREIGN KEY (self), NULL | Danh mục cha |
| `is_active` | BOOLEAN | DEFAULT TRUE | Trạng thái hiển thị |
| `created_at` | DATETIME | NOT NULL | Ngày tạo |

- **Foreign Keys**: `parent_id` REFERENCES `catalog_category(id)` ON DELETE SET NULL.
- **Indexes**: `idx_category_slug` (`slug`), `idx_category_parent` (`parent_id`).

---

### 3. Product (`catalog_product`)
Sản phẩm nội thất bán lẻ.

| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `sku` | VARCHAR(50) | UNIQUE, NOT NULL, INDEX | Mã quản lý tồn kho (Mã SKU) |
| `name` | VARCHAR(255) | NOT NULL | Tên sản phẩm nội thất |
| `slug` | VARCHAR(280) | UNIQUE, NOT NULL, INDEX | URL SEO friendly |
| `category_id` | INT | FOREIGN KEY, NOT NULL, INDEX | Thuộc danh mục |
| `description` | TEXT | NOT NULL | Mô tả đầy đủ sản phẩm |
| `dimensions` | VARCHAR(100) | NULL | Kích thước (Dài x Rộng x Cao cm) |
| `material` | VARCHAR(100) | NULL, INDEX | Chất liệu (Gỗ sồi, Da công nghiệp, Nỉ...) |
| `price` | DECIMAL(12, 2) | NOT NULL, INDEX | Giá bán chính thức |
| `original_price`| DECIMAL(12, 2) | NULL | Giá gạch trước giảm giá |
| `stock_quantity`| INT | NOT NULL, DEFAULT 0 | Số lượng tồn kho (Hỗ trợ lock row) |
| `status` | VARCHAR(20) | DEFAULT 'ACTIVE', INDEX | Enum: `DRAFT`, `ACTIVE`, `OUT_OF_STOCK` |
| `is_featured` | BOOLEAN | DEFAULT FALSE, INDEX | Sản phẩm nổi bật trang chủ |
| `created_at` | DATETIME | NOT NULL, INDEX | Ngày đăng |
| `updated_at` | DATETIME | NOT NULL | Ngày cập nhật |

- **Foreign Keys**: `category_id` REFERENCES `catalog_category(id)` ON DELETE RESTRICT.
- **Indexes**: `idx_product_slug` (`slug`), `idx_product_category` (`category_id`), `idx_product_price` (`price`), `idx_product_search` (`status`, `is_featured`, `created_at`).

---

### 4. ProductImage (`catalog_productimage`)
Hình ảnh sản phẩm (hỗ trợ nhiều góc chụp đồ nội thất).

| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `product_id` | BIGINT | FOREIGN KEY, NOT NULL, INDEX | Thuộc sản phẩm nào |
| `image_url` | VARCHAR(500) | NOT NULL | Đường dẫn WebP/AVIF CDN |
| `alt_text` | VARCHAR(255) | NULL | SEO & Accessibility Alt text |
| `is_primary` | BOOLEAN | DEFAULT FALSE | Ảnh đại diện chính |
| `display_order` | INT | DEFAULT 0 | Thứ tự sắp xếp hiển thị |

- **Foreign Keys**: `product_id` REFERENCES `catalog_product(id)` ON DELETE CASCADE.
- **Indexes**: `idx_prod_img` (`product_id`, `display_order`).

---

### 5. Cart & CartItem (`cart_cart`, `cart_cartitem`)
Giỏ hàng thời gian thực của khách hàng.

**Bảng `cart_cart`**:
| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `user_id` | BIGINT | FOREIGN KEY, NULL, UNIQUE | Người dùng (nếu đã login) |
| `session_key` | VARCHAR(100) | NULL, INDEX | Session ID (nếu chưa login) |
| `created_at` | DATETIME | NOT NULL | Ngày tạo giỏ |
| `updated_at` | DATETIME | NOT NULL | Lần cập nhật cuối |

**Bảng `cart_cartitem`**:
| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `cart_id` | BIGINT | FOREIGN KEY, NOT NULL, INDEX | Thuộc giỏ hàng nào |
| `product_id` | BIGINT | FOREIGN KEY, NOT NULL | Sản phẩm được chọn |
| `quantity` | INT | NOT NULL, DEFAULT 1 | Số lượng đặt |
| `added_at` | DATETIME | NOT NULL | Thời điểm thêm vào giỏ |

---

### 6. Order & OrderItem (`orders_order`, `orders_orderitem`)
Đơn hàng và các món sản phẩm mua.

**Bảng `orders_order`**:
| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `order_number` | VARCHAR(50) | UNIQUE, NOT NULL, INDEX | Mã đơn hàng (VD: `ORD-20260810-9842`) |
| `user_id` | BIGINT | FOREIGN KEY, NULL, INDEX | Khách hàng đặt mua |
| `customer_name`| VARCHAR(150) | NOT NULL | Tên người nhận |
| `customer_email`| VARCHAR(255) | NOT NULL | Email nhận thông báo |
| `customer_phone`| VARCHAR(20) | NOT NULL | Số điện thoại nhận hàng |
| `shipping_address`| JSON | NOT NULL | Địa chỉ chi tiết (Thành phố, Quận, Tỉnh) |
| `subtotal` | DECIMAL(12, 2) | NOT NULL | Tiền hàng ban đầu |
| `shipping_fee` | DECIMAL(12, 2) | DEFAULT 0.00 | Phí vận chuyển đồ nội thất cồng kềnh |
| `total_amount` | DECIMAL(12, 2) | NOT NULL | Tổng tiền thanh toán cuối cùng |
| `status` | VARCHAR(30) | DEFAULT 'PENDING', INDEX | Enum: `PENDING`, `CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED` |
| `payment_status`| VARCHAR(30) | DEFAULT 'UNPAID', INDEX | Enum: `UNPAID`, `PAID`, `REFUNDED` |
| `created_at` | DATETIME | NOT NULL, INDEX | Thời gian tạo đơn |

**Bảng `orders_orderitem`**:
| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `order_id` | BIGINT | FOREIGN KEY, NOT NULL, INDEX | Thuộc đơn hàng nào |
| `product_id` | BIGINT | FOREIGN KEY, RESTRICT | Sản phẩm (giữ ref) |
| `product_name` | VARCHAR(255) | NOT NULL | Snapshot tên sản phẩm |
| `unit_price` | DECIMAL(12, 2) | NOT NULL | Snapshot giá bán tại thời điểm mua |
| `quantity` | INT | NOT NULL | Số lượng mua |

---

### 7. PaymentTransaction (`payments_paymenttransaction`)
Giao dịch thanh toán cổng Stripe / PayPal (Tokenized PCI-DSS).

| Field Name | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `order_id` | BIGINT | FOREIGN KEY, NOT NULL, INDEX | Đơn hàng cần thanh toán |
| `provider` | VARCHAR(20) | NOT NULL, INDEX | Enum: `STRIPE`, `PAYPAL` |
| `transaction_id`| VARCHAR(255) | UNIQUE, NOT NULL, INDEX | Mã giao dịch từ cổng (Charge ID / PaymentIntent ID) |
| `amount` | DECIMAL(12, 2) | NOT NULL | Số tiền thanh toán |
| `currency` | VARCHAR(3) | DEFAULT 'VND' | Loại tiền |
| `status` | VARCHAR(30) | NOT NULL, INDEX | Enum: `INITIATED`, `SUCCESS`, `FAILED`, `REFUNDED` |
| `payload_response`| JSON | NULL | Meta response từ webhook cổng thanh toán |
| `created_at` | DATETIME | NOT NULL, INDEX | Thời gian giao dịch |

---

## 🔒 State Transitions & Business Rules

### Order Status Lifecycle
```
[PENDING] ────► [CONFIRMED] ────► [SHIPPED] ────► [DELIVERED]
    │                 │
    └─────────────────┴─────────► [CANCELLED] (Hoàn tồn kho stock_quantity)
```

### Database Lock for Order Creation (Race Condition Prevention)
Khi thực hiện tạo đơn hàng trong Django:
```python
with transaction.atomic():
    product = Product.objects.select_for_update().get(id=product_id)
    if product.stock_quantity < requested_qty:
        raise InsufficientStockException()
    product.stock_quantity -= requested_qty
    product.save()
    # Tạo Order & OrderItem
```
