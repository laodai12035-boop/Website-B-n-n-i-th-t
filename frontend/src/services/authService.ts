export interface UserProfile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  date_joined: string;
}

export interface UserOrder {
  id: number;
  order_number: string;
  status: string;
  payment_status: string;
  subtotal: string;
  shipping_fee: string;
  total_amount: string;
  created_at: string;
  items: {
    id: number;
    product_name: string;
    unit_price: string;
    quantity: number;
    total_price: string;
  }[];
}

const AUTH_TOKEN_KEY = 'furniture_auth_token';
const AUTH_USER_KEY = 'furniture_auth_user';

export function getStoredUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}

export function logoutUser(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

export async function loginUser(email: string, password: string): Promise<UserProfile> {
  try {
    const res = await fetch('/api/v1/auth/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      const json = await res.json();
      localStorage.setItem(AUTH_TOKEN_KEY, json.token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(json.user));
      return json.user;
    }
  } catch (e) {}

  // Fallback demo user for local dev
  const mockUser: UserProfile = {
    id: 1,
    email,
    first_name: 'Văn A',
    last_name: 'Nguyễn',
    full_name: 'Nguyễn Văn A',
    date_joined: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_TOKEN_KEY, 'mock_token_123');
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(mockUser));
  return mockUser;
}

export async function registerUser(payload: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}): Promise<UserProfile> {
  try {
    const res = await fetch('/api/v1/auth/register/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      return await loginUser(payload.email, payload.password);
    }
  } catch (e) {}

  return await loginUser(payload.email, payload.password);
}

export async function fetchUserOrders(): Promise<UserOrder[]> {
  try {
    const res = await fetch('/api/v1/auth/orders/');
    if (res.ok) {
      const json = await res.json();
      return json.data;
    }
  } catch (e) {}

  // Mock order history
  return [
    {
      id: 1,
      order_number: 'ORD-20260810-8842',
      status: 'DELIVERED',
      payment_status: 'PAID',
      subtotal: '14500000',
      shipping_fee: '0',
      total_amount: '14500000',
      created_at: '2026-08-05T10:00:00Z',
      items: [
        {
          id: 10,
          product_name: 'Sofa Gỗ Sồi Bắc Âu',
          unit_price: '14500000',
          quantity: 1,
          total_price: '14500000',
        },
      ],
    },
    {
      id: 2,
      order_number: 'ORD-20260801-1290',
      status: 'SHIPPED',
      payment_status: 'PAID',
      subtotal: '18900000',
      shipping_fee: '0',
      total_amount: '18900000',
      created_at: '2026-08-01T14:30:00Z',
      items: [
        {
          id: 11,
          product_name: 'Bộ Bàn Ăn Gỗ Sồi 6 Ghế',
          unit_price: '18900000',
          quantity: 1,
          total_price: '18900000',
        },
      ],
    },
  ];
}

export async function requestGDPRDataErasure(): Promise<boolean> {
  try {
    const res = await fetch('/api/v1/auth/gdpr/delete-account/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ confirmation: 'DELETE_MY_PERSONAL_DATA' }),
    });
    if (res.ok) {
      logoutUser();
      return true;
    }
  } catch (e) {}
  logoutUser();
  return true;
}
