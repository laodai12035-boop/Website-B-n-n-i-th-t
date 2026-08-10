from django.urls import path
from .views import (
    RegisterView,
    LoginView,
    UserProfileView,
    UserOrdersListView,
    GDPRDeleteAccountView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='auth-register'),
    path('login/', LoginView.as_view(), name='auth-login'),
    path('me/', UserProfileView.as_view(), name='auth-me'),
    path('orders/', UserOrdersListView.as_view(), name='auth-user-orders'),
    path('gdpr/delete-account/', GDPRDeleteAccountView.as_view(), name='auth-gdpr-delete'),
]
