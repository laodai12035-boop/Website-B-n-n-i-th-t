from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Q
from .models import Category, Product
from .serializers import (
    CategorySerializer,
    ProductListSerializer,
    ProductDetailSerializer,
)


class CategoryListView(generics.ListAPIView):
    """
    GET /api/v1/catalog/categories/
    Returns list of top-level categories with sub-categories.
    """
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.filter(parent__isnull=True, is_active=True).prefetch_related('children')


class ProductListView(generics.ListAPIView):
    """
    GET /api/v1/catalog/products/
    Filtered, searched, and paginated furniture product list.
    Query Params: category, search, min_price, max_price, material, sort_by, is_featured
    """
    serializer_class = ProductListSerializer

    def get_queryset(self):
        queryset = Product.objects.filter(status='ACTIVE').select_related('category').prefetch_related('images')

        # Filter by category slug
        category_slug = self.request.query_params.get('category')
        if category_slug:
            queryset = queryset.filter(
                Q(category__slug=category_slug) | Q(category__parent__slug=category_slug)
            )

        # Keyword search (name or description)
        search_query = self.request.query_params.get('search')
        if search_query:
            queryset = queryset.filter(
                Q(name__icontains=search_query) | Q(description__icontains=search_query) | Q(sku__icontains=search_query)
            )

        # Price range filter
        min_price = self.request.query_params.get('min_price')
        if min_price:
            try:
                queryset = queryset.filter(price__gte=float(min_price))
            except ValueError:
                pass

        max_price = self.request.query_params.get('max_price')
        if max_price:
            try:
                queryset = queryset.filter(price__lte=float(max_price))
            except ValueError:
                pass

        # Material filter
        material = self.request.query_params.get('material')
        if material:
            queryset = queryset.filter(material__icontains=material)

        # Featured filter
        is_featured = self.request.query_params.get('is_featured')
        if is_featured == 'true':
            queryset = queryset.filter(is_featured=True)

        # Sorting
        sort_by = self.request.query_params.get('sort_by')
        if sort_by == 'price_asc':
            queryset = queryset.order_by('price')
        elif sort_by == 'price_desc':
            queryset = queryset.order_by('-price')
        elif sort_by == 'created_at':
            queryset = queryset.order_by('-created_at')
        else:
            queryset = queryset.order_by('-created_at')

        return queryset


class ProductDetailView(generics.RetrieveAPIView):
    """
    GET /api/v1/catalog/products/{slug}/
    Retrieve full product details by slug.
    """
    serializer_class = ProductDetailSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        return Product.objects.filter(status='ACTIVE').select_related('category').prefetch_related('images')
