# Contract Specification: Cart, Checkout & Payment REST APIs

**Module**: Shopping Cart & Checkout  
**Protocol**: REST / JSON over HTTPS  
**Base Path**: `/api/v1/checkout`  

---

## 1. Add / Update Cart Item
- **Endpoint**: `POST /api/v1/cart/items/`
- **Headers**: `X-Session-Key` (Optional if guest), `Authorization: Bearer <token>` (If logged in)
- **Request Body**:
```json
{
  "product_id": 101,
  "quantity": 1
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "cart_id": 984,
    "total_items": 1,
    "subtotal": "14500000.00",
    "items": [
      {
        "id": 12,
        "product_id": 101,
        "product_name": "Sofa Gỗ Sồi Bắc Âu Cao Cấp",
        "unit_price": "14500000.00",
        "quantity": 1,
        "total_price": "14500000.00"
      }
    ]
  }
}
```

---

## 2. Process Checkout & Create Order (With Payment Intent Token)
- **Endpoint**: `POST /api/v1/checkout/orders/`
- **Headers**: `Authorization: Bearer <token>` (Optional/Guest supported)
- **Request Body**:
```json
{
  "customer_name": "Nguyễn Văn A",
  "customer_email": "nguyenvana@example.com",
  "customer_phone": "0987654321",
  "shipping_address": {
    "street": "123 Nguyễn Huệ",
    "district": "Quận 1",
    "city": "TP. Hồ Chí Minh"
  },
  "payment_provider": "STRIPE",
  "payment_token": "pm_card_visa_test_token_12345"
}
```
- **Response**: `201 Created`
```json
{
  "success": true,
  "message": "Đơn hàng đã được khởi tạo thành công",
  "data": {
    "order_number": "ORD-20260810-9842",
    "status": "CONFIRMED",
    "payment_status": "PAID",
    "subtotal": "14500000.00",
    "shipping_fee": "500000.00",
    "total_amount": "15000000.00",
    "created_at": "2026-08-10T11:30:00Z"
  }
}
```
- **Error Responses**:
  - `400 Bad Request`: Form validation error (e.g. invalid phone number/address format).
  - `409 Conflict`: Out of stock (`OUT_OF_STOCK` - insufficient inventory).
  - `402 Payment Required`: Stripe/PayPal token charge declined.
