const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3006, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
        
        await page.goto('http://localhost:3006', { waitUntil: 'networkidle0' });
        
        console.log("clicking 机构客户视角");
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.innerText && b.innerText.includes('机构客户视角'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1000));
        
        console.log("searching for fake text");
        await page.evaluate(() => {
            const inputs = Array.from(document.querySelectorAll('input'));
            const input = inputs[0];
            if (input) {
                input.value = 'FAKESTUFF';
                input.dispatchEvent(new Event('input', { bubbles: true }));
                const form = input.closest('form');
                if (form) form.dispatchEvent(new Event('submit', { bubbles: true }));
            }
        });
        await new Promise(r => setTimeout(r, 1000));

        await browser.close();
    } catch(e) {
        console.error(e);
    }
    server.close();
});
