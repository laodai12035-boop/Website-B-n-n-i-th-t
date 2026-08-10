# Contract Specification: Authentication & User Profile REST APIs

**Module**: Authentication & User Profile  
**Protocol**: REST / JSON over HTTPS  
**Base Path**: `/api/v1/auth`  

---

## 1. User Registration
- **Endpoint**: `POST /api/v1/auth/register/`
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!",
  "first_name": "Văn A",
  "last_name": "Nguyễn",
  "phone": "0912345678"
}
```
- **Response**: `201 Created`
```json
{
  "success": true,
  "message": "Đăng ký tài khoản thành công",
  "data": {
    "id": 42,
    "email": "user@example.com",
    "first_name": "Văn A",
    "last_name": "Nguyễn"
  }
}
```

---

## 2. User Login (Obtain JWT Pair)
- **Endpoint**: `POST /api/v1/auth/login/`
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "tokens": {
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "user": {
    "id": 42,
    "email": "user@example.com",
    "full_name": "Nguyễn Văn A"
  }
}
```

---

## 3. GDPR Data Erasure Request (`Right to erasure`)
- **Endpoint**: `POST /api/v1/auth/gdpr/delete-account/`
- **Authentication**: `Authorization: Bearer <token>` (Required)
- **Request Body**:
```json
{
  "confirmation": "DELETE_MY_PERSONAL_DATA"
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Dữ liệu cá nhân đã được ẩn/xóa an toàn theo quy định GDPR."
}
```
