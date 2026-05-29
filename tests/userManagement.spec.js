const { test, expect } = require('@playwright/test');
test.setTimeout(60000);

test('User Management Complete Flow', async ({ page }) => {

    // Open website
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.waitForTimeout(3000);

    // Login
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');

    await page.click('button[type="submit"]');

    await page.waitForTimeout(5000);

    // Open Admin module
    await page.click('//span[text()="Admin"]');

    await page.waitForTimeout(3000);

    // Click Add button
    await page.click('//button[text()=" Add "]');

    await page.waitForTimeout(3000);

    // Select User Role
    await page.locator('.oxd-select-text').first().click();

    await page.waitForTimeout(2000);

    await page.click('//span[text()="ESS"]');

    // Enter Employee Name
    await page.fill('input[placeholder="Type for hints..."]', 'a');

    await page.waitForTimeout(3000);

    // Select employee from dropdown
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    // Select Status
    await page.locator('.oxd-select-text').nth(1).click();

    await page.waitForTimeout(2000);

    await page.click('//span[text()="Enabled"]');

    // Generate random username
    const username = 'testuser' + Date.now();

    // Enter Username
    await page.locator('input.oxd-input').nth(1).fill(username);

    // Enter Password
    await page.locator('input[type="password"]').nth(0).fill('Admin@12345');

    await page.locator('input[type="password"]').nth(1).fill('Admin@12345');

    // Save user
    await page.click('//button[@type="submit"]');

    await page.waitForTimeout(5000);

    // Validation
    await expect(page.locator('body')).toContainText(username);

});