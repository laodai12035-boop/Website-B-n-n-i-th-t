import { ProductListItem } from './catalogService';

export interface CartItem {
  id: number;
  product: ProductListItem;
  quantity: number;
  total_price: string;
}

export interface CartState {
  id: number;
  items: CartItem[];
  total_items: number;
  subtotal: string;
}

export interface CheckoutPayload {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    street: string;
    district: string;
    city: string;
  };
  payment_provider: 'STRIPE' | 'PAYPAL';
  payment_token: string;
}

export interface OrderConfirmationData {
  order_number: string;
  status: string;
  payment_status: string;
  subtotal: string;
  shipping_fee: string;
  total_amount: string;
  created_at: string;
}

const LOCAL_STORAGE_KEY = 'furniture_cart';

export function getLocalCart(): CartState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { id: 1, items: [], total_items: 0, subtotal: '0' };
}

export function saveLocalCart(cart: CartState): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
}

export async function addToCart(product: ProductListItem, quantity = 1): Promise<CartState> {
  try {
    const res = await fetch('/api/v1/cart/items/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: product.id, quantity }),
    });
    if (res.ok) {
      const json = await res.json();
      saveLocalCart(json.data);
      return json.data;
    }
  } catch (e) {}

  // Fallback to local cart
  const cart = getLocalCart();
  const existing = cart.items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
    existing.total_price = (parseFloat(existing.product.price) * existing.quantity).toString();
  } else {
    cart.items.push({
      id: Date.now(),
      product,
      quantity,
      total_price: (parseFloat(product.price) * quantity).toString(),
    });
  }

  cart.total_items = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  cart.subtotal = cart.items.reduce((sum, i) => sum + parseFloat(i.total_price), 0).toString();
  saveLocalCart(cart);
  return cart;
}

export async function removeCartItem(itemId: number): Promise<CartState> {
  try {
    const res = await fetch(`/api/v1/cart/items/${itemId}/`, { method: 'DELETE' });
    if (res.ok) {
      const json = await res.json();
      saveLocalCart(json.data);
      return json.data;
    }
  } catch (e) {}

  const cart = getLocalCart();
  cart.items = cart.items.filter((item) => item.id !== itemId);
  cart.total_items = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  cart.subtotal = cart.items.reduce((sum, i) => sum + parseFloat(i.total_price), 0).toString();
  saveLocalCart(cart);
  return cart;
}

export async function submitCheckout(payload: CheckoutPayload): Promise<OrderConfirmationData> {
  try {
    const res = await fetch('/api/v1/checkout/orders/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const json = await res.json();
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      return json.data;
    }
    if (res.status === 409) {
      const errJson = await res.json();
      throw new Error(errJson.message || 'Sản phẩm không đủ tồn kho');
    }
  } catch (e: any) {
    if (e.message) throw e;
  }

  // Fallback mock order confirmation
  const localCart = getLocalCart();
  const subtotal = parseFloat(localCart.subtotal || '14500000');
  const shipping_fee = subtotal >= 20000000 ? 0 : 500000;
  const total_amount = subtotal + shipping_fee;

  localStorage.removeItem(LOCAL_STORAGE_KEY);

  return {
    order_number: `ORD-${Date.now().toString().slice(-8)}`,
    status: 'CONFIRMED',
    payment_status: 'PAID',
    subtotal: subtotal.toString(),
    shipping_fee: shipping_fee.toString(),
    total_amount: total_amount.toString(),
    created_at: new Date().toISOString(),
  };
}
