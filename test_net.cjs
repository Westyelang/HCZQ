const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('requestfailed', request => {
            console.log('REQUEST FAILED:', request.url(), request.failure().errorText);
        });

        page.on('response', response => {
            if (!response.ok()) {
                console.log('RESPONSE NOT OK:', response.url(), response.status());
            }
        });
        
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
        await browser.close();
    } catch(e) {
        console.error(e);
    }
})();
