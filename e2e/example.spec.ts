import { test, expect } from '@playwright/test'

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/')
  
  // Check if the navigation is visible
  await expect(page.getByRole('navigation')).toBeVisible()
  
  // Check if the main heading is present
  await expect(page.getByText(/Encuentra tu hogar ideal/i)).toBeVisible()
})

test('can navigate to properties page', async ({ page }) => {
  await page.goto('/')
  
  // Click on properties link
  await page.getByRole('link', { name: /propiedades/i }).first().click()
  
  // Should be on properties page
  await expect(page).toHaveURL(/.*propiedades/)
})

