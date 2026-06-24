const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3004, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
        
        await page.goto('http://localhost:3004', { waitUntil: 'networkidle0' });
        
        console.log("clicking 员工行为预警");
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.innerText && b.innerText.includes('员工行为预警'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1000));
        
        console.log("clicking employee card");
        await page.evaluate(() => {
            const divs = Array.from(document.querySelectorAll('div.cursor-pointer'));
            if (divs.length > 0) divs[0].click();
        });
        await new Promise(r => setTimeout(r, 1000));

        await browser.close();
    } catch(e) {
        console.error(e);
    }
    server.close();
});
