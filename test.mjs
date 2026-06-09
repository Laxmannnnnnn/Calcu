import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000');

  // Verify UI elements are present
  const resultInput = await page.$('input#result[readonly]');
  if (!resultInput) throw new Error("Result input not found or missing readonly attribute.");

  await browser.close();
  console.log("Playwright test completed successfully.");
})();