import { chromium } from 'playwright';

async function main() {
  console.log('Worker started...');
  
  const browser = await chromium.launch({
    headless: true
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    console.log('Navigating to example.com...');
    await page.goto('https://example.com');
    const title = await page.title();
    console.log(`Page title: ${title}`);
  } catch (error) {
    console.error('Error during worker execution:', error);
  } finally {
    await browser.close();
    console.log('Worker finished.');
  }
}

main().catch(console.error);
