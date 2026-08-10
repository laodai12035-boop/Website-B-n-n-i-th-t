import React from 'react';
import { ProductListItem } from '../../services/catalogService';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ShoppingBag, Eye } from 'lucide-react';

export interface ProductCardProps {
  product: ProductListItem;
  onSelect?: (product: ProductListItem) => void;
  onAddToCart?: (product: ProductListItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
}) => {
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(parseFloat(product.price));

  const formattedOriginalPrice = product.original_price
    ? new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
      }).format(parseFloat(product.original_price))
    : null;

  return (
    <Card className="flex flex-col h-full overflow-hidden group hover:border-[var(--accent-primary)] transition-all">
      {/* Product WebP Image Container */}
      <div className="relative w-full h-52 bg-[var(--bg-secondary)] overflow-hidden rounded-md">
        {product.primary_image ? (
          <img
            src={product.primary_image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)] text-sm font-serif">
            Nội Thất Cao Cấp
          </div>
        )}

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.is_featured && <Badge variant="warning">Nổi bật</Badge>}
          {product.stock_status === 'OUT_OF_STOCK' ? (
            <Badge variant="error">Hết hàng</Badge>
          ) : (
            <Badge variant="success">Còn hàng</Badge>
          )}
        </div>
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-1 mt-3 gap-2">
        <span className="text-xs text-[var(--text-muted)]">{product.category_name}</span>

        <h3
          onClick={() => onSelect && onSelect(product)}
          className="font-serif font-semibold text-base line-clamp-1 text-[var(--text-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          {product.name}
        </h3>

        {product.dimensions && (
          <p className="text-xs text-[var(--text-secondary)]">Kích thước: {product.dimensions}</p>
        )}

        {product.material && (
          <p className="text-xs text-[var(--text-muted)] line-clamp-1">Chất liệu: {product.material}</p>
        )}

        {/* Price & Action Buttons */}
        <div className="mt-auto pt-3 border-t border-[var(--border-color)] flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-base font-bold text-[var(--accent-primary)]">{formattedPrice}</span>
            {formattedOriginalPrice && (
              <span className="text-xs text-[var(--text-muted)] line-through">{formattedOriginalPrice}</span>
            )}
          </div>

          <div className="flex gap-1">
            {onSelect && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onSelect(product)}
                aria-label={`Xem chi tiết ${product.name}`}
                title="Xem chi tiết"
              >
                <Eye className="w-4 h-4" />
              </Button>
            )}
            {onAddToCart && (
              <Button
                variant="primary"
                size="sm"
                disabled={product.stock_status === 'OUT_OF_STOCK'}
                onClick={() => onAddToCart(product)}
                aria-label={`Thêm ${product.name} vào giỏ`}
                title="Thêm vào giỏ"
              >
                <ShoppingBag className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
