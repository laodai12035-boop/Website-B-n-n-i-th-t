from django.db import models


class Category(models.Model):
    """Furniture Product Category Model (Hierarchical Parent-Child tree)"""
    name = models.CharField(max_length=100, verbose_name="Tên danh mục")
    slug = models.SlugField(max_length=120, unique=True, db_index=True, verbose_name="Slug SEO")
    description = models.TextField(blank=True, null=True, verbose_name="Mô tả danh mục")
    image_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="Ảnh danh mục WebP")
    parent = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='children',
        verbose_name="Danh mục cha"
    )
    is_active = models.BooleanField(default=True, verbose_name="Trạng thái hiển thị")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Ngày tạo")

    class Meta:
        db_table = 'catalog_category'
        verbose_name = 'Danh mục sản phẩm'
        verbose_name_plural = 'Danh mục sản phẩm'
        ordering = ['name']
        indexes = [
            models.Index(fields=['slug'], name='idx_category_slug'),
            models.Index(fields=['parent'], name='idx_category_parent'),
        ]

    def __str__(self):
        return self.name


class Product(models.Model):
    """Furniture Product Model"""
    STATUS_CHOICES = (
        ('DRAFT', 'Nháp'),
        ('ACTIVE', 'Đang bán'),
        ('OUT_OF_STOCK', 'Hết hàng'),
    )

    sku = models.CharField(max_length=50, unique=True, db_index=True, verbose_name="Mã SKU")
    name = models.CharField(max_length=255, verbose_name="Tên sản phẩm nội thất")
    slug = models.SlugField(max_length=280, unique=True, db_index=True, verbose_name="Slug SEO")
    category = models.ForeignKey(
        Category,
        on_delete=models.RESTRICT,
        related_name='products',
        verbose_name="Danh mục"
    )
    description = models.TextField(verbose_name="Mô tả chi tiết")
    dimensions = models.CharField(max_length=100, blank=True, null=True, verbose_name="Kích thước (D x R x C cm)")
    material = models.CharField(max_length=100, blank=True, null=True, db_index=True, verbose_name="Chất liệu")
    price = models.DecimalField(max_digits=12, decimal_places=2, db_index=True, verbose_name="Giá bán chính thức")
    original_price = models.DecimalField(max_digits=12, decimal_places=2, blank=True, null=True, verbose_name="Giá niêm yết (gạch)")
    stock_quantity = models.IntegerField(default=0, verbose_name="Số lượng tồn kho")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ACTIVE', db_index=True, verbose_name="Trạng thái")
    is_featured = models.BooleanField(default=False, db_index=True, verbose_name="Sản phẩm nổi bật")
    created_at = models.DateTimeField(auto_now_add=True, db_index=True, verbose_name="Ngày tạo")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Ngày cập nhật")

    class Meta:
        db_table = 'catalog_product'
        verbose_name = 'Sản phẩm nội thất'
        verbose_name_plural = 'Sản phẩm nội thất'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['slug'], name='idx_product_slug'),
            models.Index(fields=['category'], name='idx_product_category'),
            models.Index(fields=['price'], name='idx_product_price'),
            models.Index(fields=['status', 'is_featured', 'created_at'], name='idx_product_search'),
        ]

    def __str__(self):
        return f"{self.name} ({self.sku})"

    @property
    def primary_image(self):
        first_img = self.images.filter(is_primary=True).first()
        if not first_img:
            first_img = self.images.first()
        return first_img.image_url if first_img else None

    @property
    def stock_status(self):
        if self.stock_quantity <= 0 or self.status == 'OUT_OF_STOCK':
            return 'OUT_OF_STOCK'
        return 'IN_STOCK'


class ProductImage(models.Model):
    """Furniture Product Gallery Images"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images',
        verbose_name="Sản phẩm"
    )
    image_url = models.URLField(max_length=500, verbose_name="Đường dẫn ảnh WebP")
    alt_text = models.CharField(max_length=255, blank=True, null=True, verbose_name="Mô tả Alt SEO")
    is_primary = models.BooleanField(default=False, verbose_name="Ảnh đại diện chính")
    display_order = models.IntegerField(default=0, verbose_name="Thứ tự hiển thị")

    class Meta:
        db_table = 'catalog_productimage'
        verbose_name = 'Hình ảnh sản phẩm'
        verbose_name_plural = 'Hình ảnh sản phẩm'
        ordering = ['display_order', 'id']
        indexes = [
            models.Index(fields=['product', 'display_order'], name='idx_prod_img'),
        ]

    def __str__(self):
        return f"Image for {self.product.name} ({'Primary' if self.is_primary else 'Gallery'})"
