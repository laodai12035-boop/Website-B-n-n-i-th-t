import pytest
from django.contrib.auth.models import User
from django.urls import reverse
from apps.orders.models import Order


@pytest.mark.django_db
class TestAuthenticationAPIs:
    def test_user_registration_success(self, client):
        """Test POST /api/v1/auth/register/ creates user"""
        url = reverse('auth-register')
        payload = {
            'email': 'newuser@example.com',
            'password': 'Password123!',
            'first_name': 'Văn D',
            'last_name': 'Nguyễn'
        }
        response = client.post(url, data=payload, content_type='application/json')
        assert response.status_code == 201
        data = response.json()
        assert data['success'] is True
        assert User.objects.filter(email='newuser@example.com').exists()

    def test_user_login_success(self, client):
        """Test POST /api/v1/auth/login/ returns auth token"""
        User.objects.create_user(
            username='userlogin@example.com',
            email='userlogin@example.com',
            password='Password123!',
            first_name='Văn',
            last_name='A'
        )

        url = reverse('auth-login')
        payload = {
            'email': 'userlogin@example.com',
            'password': 'Password123!'
        }
        response = client.post(url, data=payload, content_type='application/json')
        assert response.status_code == 200
        data = response.json()
        assert data['success'] is True
        assert 'token' in data
        assert data['user']['email'] == 'userlogin@example.com'

    def test_user_login_invalid_credentials(self, client):
        """Test POST /api/v1/auth/login/ with wrong password returns 401"""
        url = reverse('auth-login')
        payload = {
            'email': 'nonexistent@example.com',
            'password': 'WrongPassword'
        }
        response = client.post(url, data=payload, content_type='application/json')
        assert response.status_code == 401
        data = response.json()
        assert data['success'] is False

    def test_gdpr_data_erasure(self, client):
        """Test POST /api/v1/auth/gdpr/delete-account/ anonymizes user & orders"""
        user = User.objects.create_user(
            username='gdpr_user@example.com',
            email='gdpr_user@example.com',
            password='Password123!',
            first_name='Secret',
            last_name='User'
        )
        Order.objects.create(
            user=user,
            customer_name='Secret User',
            customer_email='gdpr_user@example.com',
            customer_phone='0987654321',
            shipping_address={'street': '123 Private St'},
            subtotal=1000000,
            shipping_fee=50000,
            total_amount=1050000
        )

        client.force_login(user)
        url = reverse('auth-gdpr-delete')
        payload = {'confirmation': 'DELETE_MY_PERSONAL_DATA', 'email': 'gdpr_user@example.com'}
        response = client.post(url, data=payload, content_type='application/json')

        assert response.status_code == 200
        user.refresh_from_db()
        assert user.first_name == 'Anonymized'
        assert user.is_active is False

        # Verify Order customer details were anonymized
        order = Order.objects.filter(user=user).first()
        assert order.customer_name == 'GDPR Anonymized'
