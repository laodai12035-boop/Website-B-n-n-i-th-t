import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProductCard } from './ProductCard';
import { ProductListItem } from '../../services/catalogService';

const mockProduct: ProductListItem = {
  id: 101,
  sku: 'SOFA-OAK-01',
  name: 'Sofa Gỗ Sồi Bắc Âu',
  slug: 'sofa-go-soi-bac-au',
  category_name: 'Sofa Phòng Khách',
  category_slug: 'sofa-phong-khach',
  dimensions: '220 x 85 x 75 cm',
  material: 'Gỗ sồi',
  price: '14500000',
  stock_quantity: 5,
  stock_status: 'IN_STOCK',
  is_featured: true,
  primary_image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
  created_at: '2026-08-10T08:00:00Z',
};

describe('ProductCard Component', () => {
  it('renders product details correctly', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Sofa Gỗ Sồi Bắc Âu')).toBeInTheDocument();
    expect(screen.getByText('Sofa Phòng Khách')).toBeInTheDocument();
    expect(screen.getByText(/Kích thước: 220 x 85 x 75 cm/i)).toBeInTheDocument();
    expect(screen.getByText(/Gỗ sồi/i)).toBeInTheDocument();
  });

  it('triggers onAddToCart callback when add button clicked', () => {
    const handleAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={handleAddToCart} />);
    const addButton = screen.getByRole('button', { name: /Thêm Sofa Gỗ Sồi Bắc Âu vào giỏ/i });
    fireEvent.click(addButton);
    expect(handleAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
