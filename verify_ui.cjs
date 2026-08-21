const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Desktop Homepage
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4321/');
  await page.screenshot({ path: 'homepage-desktop.png', fullPage: true });

  // Mobile Homepage
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('http://localhost:4321/');
  await page.screenshot({ path: 'homepage-mobile.png', fullPage: true });

  // Calculator Page
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:4321/calculators/retirement-income-withdrawal');
  await page.screenshot({ path: 'calculator-page.png', fullPage: true });

  await browser.close();
  console.log("Screenshots captured successfully!");
})();
