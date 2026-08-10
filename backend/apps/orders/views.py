from decimal import Decimal
from django.db import transaction
from rest_framework import status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Order, OrderItem
from .serializers import OrderCreateSerializer, OrderDetailSerializer
from apps.cart.models import Cart
from apps.catalog.models import Product
from apps.payments.services import PaymentService, PaymentProcessingError


class CheckoutOrderCreateView(APIView):
    """
    POST /api/v1/checkout/orders/
    Atomic Checkout API with MySQL Row-level Lock (select_for_update) to prevent stock race conditions.
    """
    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response({'success': False, 'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

        validated_data = serializer.validated_data

        # Get Cart
        if request.user.is_authenticated:
            cart = Cart.objects.filter(user=request.user).first()
        else:
            session_key = request.headers.get('X-Session-Key') or request.session.session_key
            cart = Cart.objects.filter(session_key=session_key).first()

        if not cart or not cart.items.exists():
            return Response({'success': False, 'message': 'Giỏ hàng của bạn đang trống'}, status=status.HTTP_400_BAD_REQUEST)

        cart_items = list(cart.items.select_related('product').all())

        try:
            # START MYSQL DB TRANSACTION WITH ROW-LEVEL LOCKS
            with transaction.atomic():
                subtotal = Decimal('0.00')

                # Lock product rows to verify stock and deduct inventory
                for item in cart_items:
                    # SELECT FOR UPDATE locks row until transaction completes
                    product = Product.objects.select_for_update().get(id=item.product.id)

                    if product.stock_quantity < item.quantity:
                        return Response({
                            'success': False,
                            'message': f'Sản phẩm "{product.name}" đã hết hàng hoặc không đủ tồn kho (còn lại {product.stock_quantity})'
                        }, status=status.HTTP_409_CONFLICT)

                    # Deduct inventory stock
                    product.stock_quantity -= item.quantity
                    if product.stock_quantity == 0:
                        product.status = 'OUT_OF_STOCK'
                    product.save()

                    subtotal += product.price * item.quantity

                shipping_fee = Decimal('500000.00') if subtotal < Decimal('20000000.00') else Decimal('0.00')
                total_amount = subtotal + shipping_fee

                # Create Order Record
                order = Order.objects.create(
                    user=request.user if request.user.is_authenticated else None,
                    customer_name=validated_data['customer_name'],
                    customer_email=validated_data['customer_email'],
                    customer_phone=validated_data['customer_phone'],
                    shipping_address=validated_data['shipping_address'],
                    subtotal=subtotal,
                    shipping_fee=shipping_fee,
                    total_amount=total_amount,
                    status='PENDING',
                    payment_status='UNPAID'
                )

                # Create Order Items
                for item in cart_items:
                    OrderItem.objects.create(
                        order=order,
                        product=item.product,
                        product_name=item.product.name,
                        unit_price=item.product.price,
                        quantity=item.quantity
                    )

                # Process Tokenized Payment (Stripe / PayPal)
                PaymentService.process_payment(
                    order=order,
                    provider=validated_data['payment_provider'],
                    token=validated_data['payment_token']
                )

                # Clear Cart on Success
                cart.items.all().delete()

                order_serializer = OrderDetailSerializer(order)
                return Response({
                    'success': True,
                    'message': 'Đặt hàng thành công',
                    'data': order_serializer.data
                }, status=status.HTTP_201_CREATED)

        except PaymentProcessingError as pe:
            return Response({'success': False, 'message': str(pe)}, status=status.HTTP_402_PAYMENT_REQUIRED)
        except Exception as e:
            return Response({'success': False, 'message': f'Lỗi hệ thống: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class OrderDetailView(generics.RetrieveAPIView):
    """
    GET /api/v1/checkout/orders/{order_number}/
    Retrieve order details by order_number.
    """
    serializer_class = OrderDetailSerializer
    lookup_field = 'order_number'

    def get_queryset(self):
        return Order.objects.prefetch_related('items')
