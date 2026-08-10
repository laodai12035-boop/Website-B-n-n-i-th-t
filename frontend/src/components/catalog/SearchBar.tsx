import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '../ui/Input';

export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onClear: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onClear }) => {
  return (
    <div className="relative w-full max-w-md">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tìm sofa, bàn ăn, giường ngủ, tủ quần áo..."
        className="pl-10 pr-10"
      />
      <Search className="w-5 h-5 absolute left-3 top-2.5 text-[var(--text-muted)] pointer-events-none" />
      {value && (
        <button
          onClick={onClear}
          className="absolute right-3 top-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          aria-label="Xóa từ khóa tìm kiếm"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
