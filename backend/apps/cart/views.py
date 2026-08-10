from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem
from .serializers import CartSerializer
from apps.catalog.models import Product


def _get_or_create_cart(request):
    """Retrieve or create Cart based on Auth User or Session Key"""
    if request.user.is_authenticated:
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return cart

    session_key = request.headers.get('X-Session-Key') or request.session.session_key
    if not session_key:
        request.session.create()
        session_key = request.session.session_key

    cart, _ = Cart.objects.get_or_create(session_key=session_key)
    return cart


class CartDetailView(APIView):
    """
    GET /api/v1/cart/
    Retrieve current shopping cart state.
    """
    def get(self, request):
        cart = _get_or_create_cart(request)
        serializer = CartSerializer(cart)
        return Response({'success': True, 'data': serializer.data})


class CartItemAddUpdateView(APIView):
    """
    POST /api/v1/cart/items/
    Add or update item quantity in cart.
    Body: { "product_id": 101, "quantity": 2 }
    """
    def post(self, request):
        cart = _get_or_create_cart(request)
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))

        if not product_id:
            return Response({'success': False, 'message': 'product_id là bắt buộc'}, status=status.HTTP_400_BAD_REQUEST)

        product = get_object_or_404(Product, id=product_id, status='ACTIVE')

        if quantity > product.stock_quantity:
            return Response({
                'success': False,
                'message': f'Số lượng tồn kho không đủ (còn lại {product.stock_quantity})'
            }, status=status.HTTP_400_BAD_REQUEST)

        cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)

        if not created and 'quantity' in request.data:
            cart_item.quantity = quantity
        elif not created:
            cart_item.quantity += quantity
        else:
            cart_item.quantity = quantity

        if cart_item.quantity <= 0:
            cart_item.delete()
        else:
            cart_item.save()

        serializer = CartSerializer(cart)
        return Response({'success': True, 'data': serializer.data})


class CartItemDeleteView(APIView):
    """
    DELETE /api/v1/cart/items/{item_id}/
    Remove item from cart.
    """
    def delete(self, request, item_id):
        cart = _get_or_create_cart(request)
        cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
        cart_item.delete()

        serializer = CartSerializer(cart)
        return Response({'success': True, 'data': serializer.data})
