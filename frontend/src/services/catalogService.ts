export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  children?: Category[];
}

export interface ProductListItem {
  id: number;
  sku: string;
  name: string;
  slug: string;
  category_name: string;
  category_slug: string;
  dimensions?: string;
  material?: string;
  price: string;
  original_price?: string;
  stock_quantity: number;
  stock_status: 'IN_STOCK' | 'OUT_OF_STOCK';
  is_featured: boolean;
  primary_image?: string;
  created_at: string;
}

export interface ProductDetail extends ProductListItem {
  description: string;
  images: {
    id: number;
    image_url: string;
    alt_text?: string;
    is_primary: boolean;
  }[];
}

const MOCK_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Phòng Khách',
    slug: 'phong-khach',
    children: [
      { id: 2, name: 'Sofa Phòng Khách', slug: 'sofa-phong-khach' },
      { id: 3, name: 'Bàn Trà - Bàn Sofa', slug: 'ban-tra' },
      { id: 4, name: 'Kệ Tivi', slug: 'ke-tivi' }
    ]
  },
  {
    id: 5,
    name: 'Phòng Ăn',
    slug: 'phong-an',
    children: [
      { id: 6, name: 'Bộ Bàn Ăn', slug: 'bo-ban-an' },
      { id: 7, name: 'Ghế Ăn', slug: 'ghe-an' }
    ]
  },
  {
    id: 8,
    name: 'Phòng Ngủ',
    slug: 'phong-ngu',
    children: [
      { id: 9, name: 'Giường Ngủ', slug: 'giuong-ngu' },
      { id: 10, name: 'Tủ Quần Áo', slug: 'tu-quan-ao' }
    ]
  }
];

const MOCK_PRODUCTS: ProductListItem[] = [
  {
    id: 101,
    sku: 'SOFA-OAK-01',
    name: 'Sofa Gỗ Sồi Bắc Âu Cao Cấp',
    slug: 'sofa-go-soi-bac-au-cao-cap',
    category_name: 'Sofa Phòng Khách',
    category_slug: 'sofa-phong-khach',
    dimensions: '220 x 85 x 75 cm',
    material: 'Gỗ sồi tự nhiên, Nỉ cao cấp',
    price: '14500000',
    original_price: '17000000',
    stock_quantity: 8,
    stock_status: 'IN_STOCK',
    is_featured: true,
    primary_image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    created_at: '2026-08-10T08:00:00Z'
  },
  {
    id: 102,
    sku: 'TABLE-OAK-02',
    name: 'Bộ Bàn Ăn Gỗ Sồi 6 Ghế Luxe',
    slug: 'bo-ban-an-go-soi-6-ghe-luxe',
    category_name: 'Bộ Bàn Ăn',
    category_slug: 'bo-ban-an',
    dimensions: '180 x 90 x 75 cm',
    material: 'Gỗ sồi Mỹ nhập khẩu',
    price: '18900000',
    original_price: '21500000',
    stock_quantity: 5,
    stock_status: 'IN_STOCK',
    is_featured: true,
    primary_image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    created_at: '2026-08-09T08:00:00Z'
  },
  {
    id: 103,
    sku: 'BED-WALNUT-03',
    name: 'Giường Ngủ Gỗ Óc Chó Royal',
    slug: 'giuong-ngu-go-oc-cho-royal',
    category_name: 'Giường Ngủ',
    category_slug: 'giuong-ngu',
    dimensions: '200 x 180 x 100 cm',
    material: 'Gỗ óc chó tự nhiên',
    price: '28500000',
    original_price: '32000000',
    stock_quantity: 3,
    stock_status: 'IN_STOCK',
    is_featured: false,
    primary_image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    created_at: '2026-08-08T08:00:00Z'
  },
  {
    id: 104,
    sku: 'CHAIR-ACCENT-04',
    name: 'Ghế Armchair Thư Giãn Da Thật',
    slug: 'ghe-armchair-thu-gian-da-that',
    category_name: 'Sofa Phòng Khách',
    category_slug: 'sofa-phong-khach',
    dimensions: '90 x 85 x 95 cm',
    material: 'Da Bò Ý, Khung thép sơn tĩnh điện',
    price: '12200000',
    original_price: '14000000',
    stock_quantity: 0,
    stock_status: 'OUT_OF_STOCK',
    is_featured: false,
    primary_image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    created_at: '2026-08-07T08:00:00Z'
  }
];

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch('/api/v1/catalog/categories/');
    if (res.ok) return await res.json();
  } catch (e) {
    // Fallback to mock data for standalone frontend dev
  }
  return MOCK_CATEGORIES;
}

export async function fetchProducts(params: {
  category?: string;
  search?: string;
  min_price?: string;
  max_price?: string;
  material?: string;
  sort_by?: string;
} = {}): Promise<ProductListItem[]> {
  try {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`/api/v1/catalog/products/?${query}`);
    if (res.ok) {
      const data = await res.json();
      return data.results || data;
    }
  } catch (e) {
    // Fallback to mock data for local UI dev
  }

  let filtered = [...MOCK_PRODUCTS];

  if (params.category) {
    filtered = filtered.filter(p => p.category_slug === params.category);
  }
  if (params.search) {
    const term = params.search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term));
  }
  if (params.min_price) {
    filtered = filtered.filter(p => parseFloat(p.price) >= parseFloat(params.min_price!));
  }
  if (params.max_price) {
    filtered = filtered.filter(p => parseFloat(p.price) <= parseFloat(params.max_price!));
  }
  if (params.material) {
    filtered = filtered.filter(p => p.material?.toLowerCase().includes(params.material!.toLowerCase()));
  }
  if (params.sort_by === 'price_asc') {
    filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
  } else if (params.sort_by === 'price_desc') {
    filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
  }

  return filtered;
}
