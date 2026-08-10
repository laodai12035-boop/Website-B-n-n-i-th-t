import pytest
from decimal import Decimal
from django.urls import reverse
from apps.catalog.models import Category, Product
from apps.cart.models import Cart, CartItem


@pytest.mark.django_db
class TestCartAPIs:
    @pytest.fixture(autouse=True)
    def setup_cart_data(self):
        self.category = Category.objects.create(name="Ghế", slug="ghe")
        self.product = Product.objects.create(
            sku="CHAIR-01",
            name="Ghế Thư Giãn",
            slug="ghe-thu-gian",
            category=self.category,
            description="Ghế sofa đơn",
            price=Decimal("4500000.00"),
            stock_quantity=10,
            status="ACTIVE"
        )

    def test_get_empty_cart(self, client):
        """Test GET /api/v1/cart/ returns empty cart"""
        url = reverse('cart-detail')
        response = client.get(url, HTTP_X_SESSION_KEY='test-session-123')
        assert response.status_code == 200
        data = response.json()
        assert data['data']['total_items'] == 0

    def test_add_item_to_cart(self, client):
        """Test POST /api/v1/cart/items/ adds product item"""
        url = reverse('cart-item-add-update')
        payload = {'product_id': self.product.id, 'quantity': 2}
        response = client.post(url, data=payload, content_type='application/json', HTTP_X_SESSION_KEY='test-session-123')
        assert response.status_code == 200
        data = response.json()
        assert data['data']['total_items'] == 2
        assert Decimal(data['data']['subtotal']) == Decimal('9000000.00')

    def test_remove_item_from_cart(self, client):
        """Test DELETE /api/v1/cart/items/{id}/ removes item"""
        cart = Cart.objects.create(session_key='test-session-123')
        item = CartItem.objects.create(cart=cart, product=self.product, quantity=1)

        url = reverse('cart-item-delete', kwargs={'item_id': item.id})
        response = client.delete(url, HTTP_X_SESSION_KEY='test-session-123')
        assert response.status_code == 200
        data = response.json()
        assert data['data']['total_items'] == 0
