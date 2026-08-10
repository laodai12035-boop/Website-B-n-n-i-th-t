# Contract Specification: Catalog & Search REST APIs

**Module**: Catalog  
**Protocol**: REST / JSON over HTTPS  
**Base Path**: `/api/v1/catalog`  

---

## 1. Get Categories Hierarchy
- **Endpoint**: `GET /api/v1/catalog/categories/`
- **Authentication**: None (Public)
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Phòng khách",
      "slug": "phong-khach",
      "description": "Nội thất cao cấp cho phòng khách",
      "image_url": "https://cdn.furniture.com/categories/phong-khach.webp",
      "children": [
        {
          "id": 2,
          "name": "Sofa phòng khách",
          "slug": "sofa-phong-khach",
          "children": []
        }
      ]
    }
  ]
}
```

---

## 2. Search & List Products (Filtered & Paginated)
- **Endpoint**: `GET /api/v1/catalog/products/`
- **Authentication**: None (Public)
- **Query Parameters**:
  - `category` (string, optional): Category slug
  - `search` (string, optional): Keyword search in name & description
  - `min_price` (number, optional): Minimum price
  - `max_price` (number, optional): Maximum price
  - `material` (string, optional): Material filter
  - `sort_by` (string, optional): `price_asc`, `price_desc`, `created_at` (default)
  - `page` (integer, default 1)
  - `page_size` (integer, default 20)
- **Response**: `200 OK`
```json
{
  "success": true,
  "count": 45,
  "next": "/api/v1/catalog/products/?page=2",
  "previous": null,
  "results": [
    {
      "id": 101,
      "sku": "SOFA-OAK-01",
      "name": "Sofa Gỗ Sồi Bắc Âu Cao Cấp",
      "slug": "sofa-go-soi-bac-au-cao-cap",
      "price": "14500000.00",
      "original_price": "17000000.00",
      "dimensions": "220x85x75 cm",
      "material": "Gỗ sồi tự nhiên, Nỉ cao cấp",
      "primary_image": "https://cdn.furniture.com/products/sofa-oak-primary.webp",
      "is_featured": true,
      "stock_status": "IN_STOCK"
    }
  ]
}
```

---

## 3. Get Product Detail
- **Endpoint**: `GET /api/v1/catalog/products/{slug}/`
- **Authentication**: None (Public)
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 101,
    "sku": "SOFA-OAK-01",
    "name": "Sofa Gỗ Sồi Bắc Âu Cao Cấp",
    "slug": "sofa-go-soi-bac-au-cao-cap",
    "category": {
      "id": 2,
      "name": "Sofa phòng khách",
      "slug": "sofa-phong-khach"
    },
    "description": "Sofa phòng khách làm từ gỗ sồi tự nhiên nhập khẩu...",
    "dimensions": "220x85x75 cm",
    "material": "Gỗ sồi tự nhiên, Nỉ cao cấp",
    "price": "14500000.00",
    "original_price": "17000000.00",
    "stock_quantity": 8,
    "images": [
      {
        "id": 1,
        "image_url": "https://cdn.furniture.com/products/sofa-oak-primary.webp",
        "alt_text": "Mặt trước Sofa Gỗ Sồi",
        "is_primary": true
      },
      {
        "id": 2,
        "image_url": "https://cdn.furniture.com/products/sofa-oak-side.webp",
        "alt_text": "Góc nghiêng Sofa Gỗ Sồi",
        "is_primary": false
      }
    ]
  }
}
```
- **Error Response**: `404 Not Found` if slug does not exist.
