import { test, expect } from '@playwright/test';

test.describe('E2E Purchase Funnel - Furniture E-Commerce', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/');
  });

  test('should allow user to search product, add to cart, and complete checkout', async ({ page }) => {
    // 1. Verify Header & Title
    await expect(page.locator('h1')).toContainText('Nội Thất Cao Cấp');

    // 2. Search for Sofa product
    const searchInput = page.getByPlaceholder(/Tìm sofa, bàn ăn/i);
    await searchInput.fill('Sofa');
    await expect(page.getByText('Sofa Gỗ Sồi Bắc Âu')).toBeVisible();

    // 3. Add item to Shopping Cart
    const addToCartBtn = page.getByRole('button', { name: /Thêm Sofa Gỗ Sồi Bắc Âu vào giỏ/i });
    await addToCartBtn.click();

    // 4. Verify Cart Drawer appears with item and total
    await expect(page.getByRole('dialog', { name: /Giỏ Hàng Nội Thất/i })).toBeVisible();
    await expect(page.getByText('14.500.000 ₫')).toBeVisible();

    // 5. Proceed to Checkout
    const checkoutBtn = page.getByRole('button', { name: /Tiến Hành Thanh Toán/i });
    await checkoutBtn.click();

    // 6. Verify Checkout Form Modal
    await expect(page.getByRole('dialog', { name: /Thanh Toán Đơn Hàng Nội Thất/i })).toBeVisible();
    const submitBtn = page.getByRole('button', { name: /Xác Nhận & Thanh Toán/i });
    await submitBtn.click();

    // 7. Verify Order Confirmation Success Modal
    await expect(page.getByRole('dialog', { name: /Đặt Hàng Thành Công!/i })).toBeVisible();
    await expect(page.getByText(/Mã đơn hàng:/i)).toBeVisible();
  });
});
