from django.db import models
from django.conf import settings
from apps.catalog.models import Product


class Cart(models.Model):
    """Shopping Cart Model (supports guest session & logged in users)"""
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        blank=True,
        null=True,
        related_name='cart',
        verbose_name="Khách hàng"
    )
    session_key = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        db_index=True,
        verbose_name="Session Key khách vãng lai"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Ngày tạo")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Cập nhật lần cuối")

    class Meta:
        db_table = 'cart_cart'
        verbose_name = 'Giỏ hàng'
        verbose_name_plural = 'Giỏ hàng'

    def __str__(self):
        return f"Cart {self.id} ({'User: ' + str(self.user) if self.user else 'Guest: ' + str(self.session_key)})"

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())

    @property
    def subtotal(self):
        return sum(item.total_price for item in self.items.all())


class CartItem(models.Model):
    """Individual item in the Shopping Cart"""
    cart = models.ForeignKey(
        Cart,
        on_delete=models.CASCADE,
        related_name='items',
        verbose_name="Giỏ hàng"
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        verbose_name="Sản phẩm nội thất"
    )
    quantity = models.PositiveIntegerField(default=1, verbose_name="Số lượng đặt")
    added_at = models.DateTimeField(auto_now_add=True, verbose_name="Thời điểm thêm")

    class Meta:
        db_table = 'cart_cartitem'
        verbose_name = 'Món trong giỏ hàng'
        verbose_name_plural = 'Món trong giỏ hàng'
        unique_together = ('cart', 'product')

    def __str__(self):
        return f"{self.quantity}x {self.product.name}"

    @property
    def total_price(self):
        return self.product.price * self.quantity
