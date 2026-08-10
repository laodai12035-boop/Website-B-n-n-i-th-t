import React, { useEffect, useState } from 'react';
import {
  Category,
  ProductListItem,
  fetchCategories,
  fetchProducts,
} from '../services/catalogService';
import { ProductCard } from '../components/catalog/ProductCard';
import { ProductFilter, FilterState } from '../components/catalog/ProductFilter';
import { SearchBar } from '../components/catalog/SearchBar';
import { SkeletonLoader } from '../components/ui/SkeletonLoader';
import { Button } from '../components/ui/Button';
import { SlidersHorizontal } from 'lucide-react';
import { Drawer } from '../components/ui/Drawer';

export const CatalogPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  const [filterState, setFilterState] = useState<FilterState>({
    category: '',
    min_price: '',
    max_price: '',
    material: '',
    sort_by: 'created_at',
  });

  useEffect(() => {
    fetchCategories().then((cats) => setCategories(cats));
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ ...filterState, search }).then((prods) => {
      setProducts(prods);
      setLoading(false);
    });
  }, [filterState, search]);

  const handleFilterChange = (next: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...next }));
  };

  const handleResetFilter = () => {
    setSearch('');
    setFilterState({
      category: '',
      min_price: '',
      max_price: '',
      material: '',
      sort_by: 'created_at',
    });
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Search Header & Mobile Filter Trigger */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[var(--bg-surface)] p-4 rounded-lg border border-[var(--border-color)]">
        <SearchBar
          value={search}
          onChange={(val) => setSearch(val)}
          onClear={() => setSearch('')}
        />

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <span className="text-xs text-[var(--text-muted)] font-medium">
            Hiển thị {products.length} sản phẩm
          </span>
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsFilterDrawerOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Bộ lọc
          </Button>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filter (Hidden on Mobile/Tablet) */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-20">
          <ProductFilter
            categories={categories}
            filterState={filterState}
            onChange={handleFilterChange}
            onReset={handleResetFilter}
          />
        </aside>

        {/* Product Grid */}
        <section className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div key={idx} className="flex flex-col gap-3 p-4 border border-[var(--border-color)] rounded-lg bg-[var(--bg-surface)]">
                  <SkeletonLoader height="180px" className="rounded-md" />
                  <SkeletonLoader width="60%" height="1.25rem" />
                  <SkeletonLoader width="40%" height="1rem" />
                  <SkeletonLoader width="100%" height="2.5rem" className="mt-2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-lg text-center p-6 gap-3">
              <span className="text-4xl">🛋️</span>
              <h3 className="text-lg font-serif font-semibold text-[var(--text-primary)]">
                Không tìm thấy sản phẩm nội thất phù hợp
              </h3>
              <p className="text-xs text-[var(--text-muted)] max-w-md">
                Thử thay đổi từ khóa tìm kiếm hoặc điều chỉnh khoảng giá/danh mục trong bộ lọc.
              </p>
              <Button variant="primary" size="sm" onClick={handleResetFilter} className="mt-2">
                Đặt lại tất cả bộ lọc
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(p) => alert(`Xem chi tiết: ${p.name}`)}
                  onAddToCart={(p) => alert(`Đã thêm ${p.name} vào giỏ hàng!`)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        title="Bộ Lọc Sản Phẩm Nội Thất"
        position="left"
      >
        <ProductFilter
          categories={categories}
          filterState={filterState}
          onChange={(next) => {
            handleFilterChange(next);
          }}
          onReset={handleResetFilter}
        />
        <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
          <Button variant="primary" className="w-full" onClick={() => setIsFilterDrawerOpen(false)}>
            Xem kết quả ({products.length})
          </Button>
        </div>
      </Drawer>
    </div>
  );
};
