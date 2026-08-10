import React from 'react';
import { Category } from '../../services/catalogService';
import { Button } from '../ui/Button';
import { Filter, RotateCcw } from 'lucide-react';

export interface FilterState {
  category: string;
  min_price: string;
  max_price: string;
  material: string;
  sort_by: string;
}

export interface ProductFilterProps {
  categories: Category[];
  filterState: FilterState;
  onChange: (nextState: Partial<FilterState>) => void;
  onReset: () => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  categories,
  filterState,
  onChange,
  onReset,
}) => {
  return (
    <div className="flex flex-col gap-6 bg-[var(--bg-surface)] border border-[var(--border-color)] p-5 rounded-lg">
      <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
        <div className="flex items-center gap-2 font-semibold text-base">
          <Filter className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Bộ Lọc Sản Phẩm</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] flex items-center gap-1"
          title="Đặt lại bộ lọc"
        >
          <RotateCcw className="w-3 h-3" />
          Đặt lại
        </button>
      </div>

      {/* Sắp xếp */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Sắp xếp theo
        </label>
        <select
          value={filterState.sort_by}
          onChange={(e) => onChange({ sort_by: e.target.value })}
          className="w-full px-3 py-2 border rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-color)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
        >
          <option value="created_at">Mới nhất</option>
          <option value="price_asc">Giá: Thấp đến Cao</option>
          <option value="price_desc">Giá: Cao đến Thấp</option>
        </select>
      </div>

      {/* Danh mục */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Danh Mục Nội Thất
        </label>
        <div className="flex flex-col gap-1 text-sm">
          <button
            onClick={() => onChange({ category: '' })}
            className={`text-left px-2 py-1.5 rounded transition-colors ${
              !filterState.category
                ? 'bg-[var(--accent-light)] text-[var(--accent-primary)] font-semibold'
                : 'hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]'
            }`}
          >
            Tất cả danh mục
          </button>
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col">
              <button
                onClick={() => onChange({ category: cat.slug })}
                className={`text-left px-2 py-1.5 rounded transition-colors ${
                  filterState.category === cat.slug
                    ? 'bg-[var(--accent-light)] text-[var(--accent-primary)] font-semibold'
                    : 'hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                }`}
              >
                {cat.name}
              </button>
              {cat.children && (
                <div className="pl-4 flex flex-col gap-1 border-l-2 border-[var(--border-color)] ml-2 my-1">
                  {cat.children.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => onChange({ category: sub.slug })}
                      className={`text-left px-2 py-1 text-xs rounded transition-colors ${
                        filterState.category === sub.slug
                          ? 'bg-[var(--accent-light)] text-[var(--accent-primary)] font-semibold'
                          : 'hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Khoảng Giá */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Khoảng Giá (VND)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Từ"
            value={filterState.min_price}
            onChange={(e) => onChange({ min_price: e.target.value })}
            className="px-2 py-1.5 text-xs border rounded bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-color)] focus:ring-1 focus:ring-[var(--accent-primary)]"
          />
          <input
            type="number"
            placeholder="Đến"
            value={filterState.max_price}
            onChange={(e) => onChange({ max_price: e.target.value })}
            className="px-2 py-1.5 text-xs border rounded bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-color)] focus:ring-1 focus:ring-[var(--accent-primary)]"
          />
        </div>
      </div>

      {/* Chất liệu */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Chất Liệu
        </label>
        <div className="flex flex-wrap gap-1.5">
          {['Gỗ sồi', 'Gỗ óc chó', 'Da Bò Ý', 'Nỉ cao cấp', 'Khung thép'].map((mat) => (
            <button
              key={mat}
              onClick={() =>
                onChange({ material: filterState.material === mat ? '' : mat })
              }
              className={`px-2.5 py-1 text-xs rounded-full border transition-colors ${
                filterState.material === mat
                  ? 'bg-[var(--accent-primary)] text-white border-transparent'
                  : 'border-[var(--border-color)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
