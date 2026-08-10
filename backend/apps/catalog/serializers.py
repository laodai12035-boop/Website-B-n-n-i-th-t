from rest_framework import serializers
from .models import Category, Product, ProductImage


class CategoryChildSerializer(serializers.ModelSerializer):
    """Sub-categories recursive serializer"""
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image_url']


class CategorySerializer(serializers.ModelSerializer):
    """Top-level Category tree serializer"""
    children = CategoryChildSerializer(many=True, read_only=True)

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image_url', 'parent', 'children']


class ProductImageSerializer(serializers.ModelSerializer):
    """Product Image Gallery Serializer"""
    class Meta:
        model = ProductImage
        fields = ['id', 'image_url', 'alt_text', 'is_primary', 'display_order']


class ProductListSerializer(serializers.ModelSerializer):
    """Lightweight Product List Serializer for Catalog Grid"""
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    primary_image = serializers.CharField(read_only=True)
    stock_status = serializers.CharField(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'sku', 'name', 'slug', 'category_name', 'category_slug',
            'dimensions', 'material', 'price', 'original_price',
            'stock_quantity', 'stock_status', 'is_featured', 'primary_image', 'created_at'
        ]


class ProductDetailSerializer(serializers.ModelSerializer):
    """Full Product Detail Serializer with Gallery & Category Information"""
    category = CategoryChildSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    stock_status = serializers.CharField(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'sku', 'name', 'slug', 'category', 'description',
            'dimensions', 'material', 'price', 'original_price',
            'stock_quantity', 'stock_status', 'status', 'is_featured',
            'images', 'created_at', 'updated_at'
        ]
