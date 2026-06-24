const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        let hasError = false;
        page.on('console', msg => {
            if (msg.type() === 'error') {
                console.log('PAGE LOG ERROR:', msg.text());
                hasError = true;
            }
        });
        page.on('pageerror', error => {
            console.log('PAGE ERROR:', error.message);
            hasError = true;
        });
        
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
        console.log("Checking Risk Alerts...");
        await page.evaluate(async () => {
            const elements = Array.from(document.querySelectorAll('button, div.cursor-pointer, .clickable'));
            for(let el of elements) {
                if (el) {
                    try { el.click(); } catch(e) {}
                    await new Promise(r => setTimeout(r, 100));
                }
            }
        });

        console.log("Switching to Institutional Client...");
        await page.evaluate(() => {
             const buttons = Array.from(document.querySelectorAll('button'));
             const btn = buttons.find(b => b.innerText && b.innerText.includes('机构服务'));
             if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1000));
        
        console.log("Interacting in Institutional Client...");
        await page.evaluate(async () => {
             const elements = Array.from(document.querySelectorAll('button, div.cursor-pointer, .clickable'));
             for(let el of elements) {
                 if (el) {
                     try { el.click(); } catch(e) {}
                     await new Promise(r => setTimeout(r, 100));
                 }
             }
        });

        await new Promise(r => setTimeout(r, 2000));
        await browser.close();
        if (!hasError) console.log("No script errors encountered.");
    } catch(e) {
        console.error(e);
    }
})();
