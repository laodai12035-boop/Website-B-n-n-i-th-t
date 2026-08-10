import pytest
from decimal import Decimal
from django.urls import reverse
from apps.catalog.models import Category, Product
from apps.cart.models import Cart, CartItem
from apps.orders.models import Order


@pytest.mark.django_db
class TestCheckoutOrderAPI:
    @pytest.fixture(autouse=True)
    def setup_checkout_data(self):
        self.category = Category.objects.create(name="Bàn", slug="ban")
        self.product = Product.objects.create(
            sku="TABLE-01",
            name="Bàn Làm Việc Gỗ Sồi",
            slug="ban-lam-viec-go-soi",
            category=self.category,
            description="Bàn làm việc cao cấp",
            price=Decimal("8500000.00"),
            stock_quantity=2,
            status="ACTIVE"
        )
        self.session_key = "checkout-session-999"
        self.cart = Cart.objects.create(session_key=self.session_key)
        self.cart_item = CartItem.objects.create(cart=self.cart, product=self.product, quantity=1)

    def test_checkout_order_creation_success(self, client):
        """Test POST /api/v1/checkout/orders/ creates order and deducts inventory stock"""
        url = reverse('checkout-order-create')
        payload = {
            'customer_name': 'Nguyễn Văn B',
            'customer_email': 'nguyenvanb@example.com',
            'customer_phone': '0988776655',
            'shipping_address': {
                'street': '456 Le Loi',
                'district': 'Quan 1',
                'city': 'TP.HCM'
            },
            'payment_provider': 'STRIPE',
            'payment_token': 'pm_card_visa_test_1234'
        }

        response = client.post(url, data=payload, content_type='application/json', HTTP_X_SESSION_KEY=self.session_key)
        assert response.status_code == 201
        data = response.json()
        assert data['success'] is True
        assert data['data']['status'] == 'CONFIRMED'
        assert data['data']['payment_status'] == 'PAID'

        # Verify stock was deducted in DB (from 2 to 1)
        self.product.refresh_from_db()
        assert self.product.stock_quantity == 1

        # Verify cart was cleared
        assert not CartItem.objects.filter(cart=self.cart).exists()

    def test_checkout_out_of_stock_conflict(self, client):
        """Test order creation returns 409 Conflict if stock is insufficient"""
        self.cart_item.quantity = 5
        self.cart_item.save()

        url = reverse('checkout-order-create')
        payload = {
            'customer_name': 'Nguyễn Văn C',
            'customer_email': 'nguyenvanc@example.com',
            'customer_phone': '0988776655',
            'shipping_address': {'street': '789 Tran Hung Dao'},
            'payment_provider': 'STRIPE',
            'payment_token': 'pm_card_visa_test_1234'
        }

        response = client.post(url, data=payload, content_type='application/json', HTTP_X_SESSION_KEY=self.session_key)
        assert response.status_code == 409
        data = response.json()
        assert 'không đủ' in data['message']
