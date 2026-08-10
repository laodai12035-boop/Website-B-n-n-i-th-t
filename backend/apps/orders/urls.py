from django.urls import path
from .views import CheckoutOrderCreateView, OrderDetailView

urlpatterns = [
    path('orders/', CheckoutOrderCreateView.as_view(), name='checkout-order-create'),
    path('orders/<str:order_number>/', OrderDetailView.as_view(), name='order-detail'),
]
