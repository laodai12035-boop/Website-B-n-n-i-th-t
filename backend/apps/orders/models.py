import uuid
from django.db import models
from django.conf import settings
from apps.catalog.models import Product


def generate_order_number():
    return f"ORD-{uuid.uuid4().hex[:8].upper()}"


class Order(models.Model):
    """Furniture Order Header Model"""
    STATUS_CHOICES = (
        ('PENDING', 'Chờ xác nhận'),
        ('CONFIRMED', 'Đã xác nhận'),
        ('SHIPPED', 'Đang vận chuyển'),
        ('DELIVERED', 'Đã giao hàng'),
        ('CANCELLED', 'Đã hủy'),
    )

    PAYMENT_STATUS_CHOICES = (
        ('UNPAID', 'Chưa thanh toán'),
        ('PAID', 'Đã thanh toán'),
        ('REFUNDED', 'Đã hoàn tiền'),
    )

    order_number = models.CharField(
        max_length=50,
        unique=True,
        default=generate_order_number,
        db_index=True,
        verbose_name="Mã đơn hàng"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='orders',
        verbose_name="Tài khoản khách hàng"
    )
    customer_name = models.CharField(max_length=150, verbose_name="Tên người nhận")
    customer_email = models.EmailField(verbose_name="Email nhận thông báo")
    customer_phone = models.CharField(max_length=20, verbose_name="Số điện thoại nhận hàng")
    shipping_address = models.JSONField(verbose_name="Địa chỉ chi tiết (JSON)")
    subtotal = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Tiền hàng")
    shipping_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0.00, verbose_name="Phí vận chuyển đồ gỗ")
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Tổng tiền thanh toán")
    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='PENDING',
        db_index=True,
        verbose_name="Trạng thái đơn hàng"
    )
    payment_status = models.CharField(
        max_length=30,
        choices=PAYMENT_STATUS_CHOICES,
        default='UNPAID',
        db_index=True,
        verbose_name="Trạng thái thanh toán"
    )
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name="Thời gian tạo đơn")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Ngày cập nhật")

    class Meta:
        db_table = 'orders_order'
        verbose_name = 'Đơn hàng'
        verbose_name_plural = 'Đơn hàng'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['order_number'], name='idx_order_number'),
            models.Index(fields=['user', 'created_at'], name='idx_order_user_created'),
            models.Index(fields=['status', 'created_at'], name='idx_order_status_created'),
        ]

    def __str__(self):
        return f"Order {self.order_number} - {self.customer_name} ({self.total_amount} VND)"


class OrderItem(models.Model):
    """Snapshot of purchased products within an Order"""
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items',
        verbose_name="Đơn hàng"
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.RESTRICT,
        verbose_name="Sản phẩm"
    )
    product_name = models.CharField(max_length=255, verbose_name="Snapshot Tên sản phẩm")
    unit_price = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Snapshot Giá bán")
    quantity = models.PositiveIntegerField(verbose_name="Số lượng mua")

    class Meta:
        db_table = 'orders_orderitem'
        verbose_name = 'Chi tiết đơn hàng'
        verbose_name_plural = 'Chi tiết đơn hàng'

    def __str__(self):
        return f"{self.quantity}x {self.product_name} in {self.order.order_number}"

    @property
    def total_price(self):
        return self.unit_price * self.quantity
