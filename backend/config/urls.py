from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView


def health_check(request):
    """System Health Check Endpoint"""
    return JsonResponse({
        "status": "healthy",
        "service": "Furniture E-Commerce Django Backend",
        "version": "1.0.0",
        "database": "MySQL 8.0"
    })


urlpatterns = [
    path('admin/', admin.site.urls),
    # System Health Check
    path('api/v1/health/', health_check, name='health-check'),
    # Auth & GDPR APIs
    path('api/v1/auth/', include('apps.authentication.urls')),
    # Catalog APIs
    path('api/v1/catalog/', include('apps.catalog.urls')),
    # Cart APIs
    path('api/v1/cart/', include('apps.cart.urls')),
    # Checkout & Orders APIs
    path('api/v1/checkout/', include('apps.orders.urls')),
    # OpenAPI Schema & Swagger UI
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('swagger/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]
