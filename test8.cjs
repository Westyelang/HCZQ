const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3008, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        let hasError = false;
        page.on('console', msg => {
            if (msg.type() === 'error' && !msg.text().includes('404')) {
                console.log('PAGE LOG ERROR:', msg.text());
                hasError = true;
            }
        });
        page.on('pageerror', error => {
            console.log('PAGE ERROR:', error.message);
            hasError = true;
        });
        
        await page.goto('http://localhost:3008', { waitUntil: 'networkidle0' });
        
        await page.evaluate(async () => {
            const elements = Array.from(document.querySelectorAll('button, div.cursor-pointer, .clickable'));
            for(let el of elements) {
                if (el) {
                    try { el.click(); } catch(e) {}
                    await new Promise(r => setTimeout(r, 100)); // wait for transitions
                }
            }
        });
        await new Promise(r => setTimeout(r, 2000));
        await browser.close();
        if (!hasError) console.log("No script errors encountered during random click test.");
    } catch(e) {
        console.error(e);
    }
    server.close();
});
