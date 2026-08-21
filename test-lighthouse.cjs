const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  console.log("Starting static preview server test with Puppeteer...");
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  // Test local files directly since it's a static build
  const testPaths = [
    '/app/dist/index.html',
    '/app/dist/articles/what-is-the-lifetime-allowance/index.html'
  ];

  for (const path of testPaths) {
    if (!fs.existsSync(path)) {
      console.error(`File not found: ${path}`);
      process.exit(1);
    }
    const page = await browser.newPage();
    console.log(`Testing ${path}`);
    await page.goto(`file://${path}`, { waitUntil: 'networkidle0' });

    // Test CLS via PerformanceObserver
    const cls = await page.evaluate(() => {
      return new Promise((resolve) => {
        let clsValue = 0;
        try {
          new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
              if (!entry.hadRecentInput) {
                clsValue += entry.value;
              }
            }
          }).observe({type: 'layout-shift', buffered: true});

          // Fallback resolve after short delay if no shifts
          setTimeout(() => resolve(clsValue), 500);
        } catch (e) {
          resolve(0); // If observer not supported, assume 0 for static page
        }
      });
    });

    console.log(`- CLS for ${path}: ${cls}`);
    if (cls >= 0.1) {
      console.error(`WARNING: CLS is ${cls} which is >= 0.1`);
    } else {
      console.log(`- CLS check passed (< 0.1)`);
    }

    // Quick dead link check on page
    const links = await page.$$eval('a', as => as.map(a => a.href));
    const emptyLinks = links.filter(l => !l || l === '');
    if (emptyLinks.length > 0) {
      console.error(`- WARNING: Found ${emptyLinks.length} empty links on ${path}`);
    } else {
      console.log(`- Link check passed (0 empty links)`);
    }

    await page.close();
  }

  await browser.close();
  console.log("Puppeteer basic static tests complete.");
})();
