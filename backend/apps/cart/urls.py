from django.urls import path
from .views import CartDetailView, CartItemAddUpdateView, CartItemDeleteView

urlpatterns = [
    path('', CartDetailView.as_view(), name='cart-detail'),
    path('items/', CartItemAddUpdateView.as_view(), name='cart-item-add-update'),
    path('items/<int:item_id>/', CartItemDeleteView.as_view(), name='cart-item-delete'),
]
