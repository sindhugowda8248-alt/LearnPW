const { test, expect } = require('@playwright/test');

test.describe('VWO Invalid Login Test Cases', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://app.vwo.com/#/login');
  });

  test('TC-LOGIN-INV-001: Arabic email address', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('المستخدم@vwo.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    
    // Check for error text
    await expect(page.locator('body')).toContainText(/enter a valid email|invalid/i);
  });

  test('TC-LOGIN-INV-002: Chinese email address', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('用户测试@vwo.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    
    await expect(page.locator('body')).toContainText(/enter a valid email|invalid/i);
  });

  test('TC-LOGIN-INV-003: Dummy random string', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('dummy123xyz');
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    
    await expect(page.locator('body')).toContainText(/enter a valid email|invalid/i);
  });

  test('TC-LOGIN-INV-004: Missing domain', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('validuser@domain');
    await page.getByRole('textbox', { name: 'Password' }).fill('testpassword123');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    
    await expect(page.locator('body')).toContainText(/enter a valid email|invalid/i);
  });

  test('TC-LOGIN-INV-005: Missing password', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('testuser@vwo.com');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    
    await expect(page.locator('body')).toContainText(/password/i);
  });
});
