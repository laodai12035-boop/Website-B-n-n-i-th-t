from django.db import models
from apps.orders.models import Order


class PaymentTransaction(models.Model):
    """Tokenized PCI-DSS Compliant Payment Transaction Record"""
    PROVIDER_CHOICES = (
        ('STRIPE', 'Stripe Elements'),
        ('PAYPAL', 'PayPal REST API'),
    )

    STATUS_CHOICES = (
        ('INITIATED', 'Khởi tạo'),
        ('SUCCESS', 'Thành công'),
        ('FAILED', 'Thất bại'),
        ('REFUNDED', 'Hoàn tiền'),
    )

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='transactions',
        verbose_name="Đơn hàng"
    )
    provider = models.CharField(max_length=20, choices=PROVIDER_CHOICES, db_index=True, verbose_name="Cổng thanh toán")
    transaction_id = models.CharField(max_length=255, unique=True, db_index=True, verbose_name="Mã giao dịch từ cổng")
    amount = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Số tiền")
    currency = models.CharField(max_length=3, default='VND', verbose_name="Loại tiền")
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='INITIATED', db_index=True, verbose_name="Trạng thái giao dịch")
    payload_response = models.JSONField(blank=True, null=True, verbose_name="Meta Response")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name="Thời gian")

    class Meta:
        db_table = 'payments_paymenttransaction'
        verbose_name = 'Giao dịch thanh toán'
        verbose_name_plural = 'Giao dịch thanh toán'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.provider} {self.transaction_id} ({self.status})"
