import pytest
from decimal import Decimal
from django.urls import reverse
from apps.catalog.models import Category, Product, ProductImage


@pytest.mark.django_db
class TestCatalogAPIs:
    @pytest.fixture(autouse=True)
    def setup_catalog_data(self):
        """Create sample categories and products for unit tests"""
        self.category_parent = Category.objects.create(
            name="Phòng khách",
            slug="phong-khach",
            description="Nội thất phòng khách"
        )
        self.category_sub = Category.objects.create(
            name="Sofa phòng khách",
            slug="sofa-phong-khach",
            parent=self.category_parent
        )

        self.product_1 = Product.objects.create(
            sku="SOFA-OAK-01",
            name="Sofa Gỗ Sồi Bắc Âu",
            slug="sofa-go-soi-bac-au",
            category=self.category_sub,
            description="Sofa phòng khách gỗ sồi",
            dimensions="220x85x75 cm",
            material="Gỗ sồi",
            price=Decimal("14500000.00"),
            stock_quantity=10,
            status="ACTIVE",
            is_featured=True
        )
        ProductImage.objects.create(
            product=self.product_1,
            image_url="https://cdn.furniture.com/sofa-oak.webp",
            is_primary=True
        )

        self.product_2 = Product.objects.create(
            sku="TABLE-OAK-02",
            name="Bàn Ăn Gỗ Sồi 6 Ghế",
            slug="ban-an-go-soi-6-ghe",
            category=self.category_parent,
            description="Bàn ăn gỗ sồi gia đình",
            dimensions="180x90x75 cm",
            material="Gỗ sồi",
            price=Decimal("18900000.00"),
            stock_quantity=5,
            status="ACTIVE",
            is_featured=False
        )

    def test_get_categories_list(self, client):
        """Test GET /api/v1/catalog/categories/ returns top-level tree"""
        url = reverse('category-list')
        response = client.get(url)
        assert response.status_code == 200
        data = response.json()
        assert len(data) == 1
        assert data[0]['slug'] == 'phong-khach'
        assert len(data[0]['children']) == 1
        assert data[0]['children'][0]['slug'] == 'sofa-phong-khach'

    def test_get_products_list(self, client):
        """Test GET /api/v1/catalog/products/ returns active products"""
        url = reverse('product-list')
        response = client.get(url)
        assert response.status_code == 200
        data = response.json()
        assert data['count'] == 2

    def test_filter_products_by_category(self, client):
        """Test filtering products by category slug"""
        url = reverse('product-list') + '?category=sofa-phong-khach'
        response = client.get(url)
        assert response.status_code == 200
        data = response.json()
        assert data['count'] == 1
        assert data['results'][0]['sku'] == 'SOFA-OAK-01'

    def test_filter_products_by_search_keyword(self, client):
        """Test searching products by keyword"""
        url = reverse('product-list') + '?search=Bàn'
        response = client.get(url)
        assert response.status_code == 200
        data = response.json()
        assert data['count'] == 1
        assert data['results'][0]['sku'] == 'TABLE-OAK-02'

    def test_get_product_detail_success(self, client):
        """Test GET /api/v1/catalog/products/{slug}/ returns full details"""
        url = reverse('product-detail', kwargs={'slug': 'sofa-go-soi-bac-au'})
        response = client.get(url)
        assert response.status_code == 200
        data = response.json()
        assert data['sku'] == 'SOFA-OAK-01'
        assert len(data['images']) == 1
        assert data['images'][0]['image_url'] == 'https://cdn.furniture.com/sofa-oak.webp'

    def test_get_product_detail_not_found(self, client):
        """Test GET /api/v1/catalog/products/invalid-slug/ returns 404"""
        url = reverse('product-detail', kwargs={'slug': 'invalid-slug'})
        response = client.get(url)
        assert response.status_code == 404
