const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('pageerror', err => {
            console.log('PAGE ERROR (uncaught exception):', err.message);
        });
        
        page.on('console', msg => {
            console.log('CONSOLE LOG:', msg.text());
        });
        
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
        
        await new Promise(r => setTimeout(r, 2000));
        await browser.close();
    } catch(e) {
        console.error(e);
    }
})();
