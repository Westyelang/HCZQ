const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3007, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
        
        await page.goto('http://localhost:3007', { waitUntil: 'networkidle0' });
        
        console.log("finding all buttons");
        const getButtonTexts = await page.evaluate(() => {
            return Array.from(document.querySelectorAll('button')).map(b => b.innerText);
        });
        console.log("Buttons:", getButtonTexts.join(', '));

        console.log("clicking 异常提醒");
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.innerText && b.innerText.includes('异常提醒'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1000));
        
        console.log("clicking 机构服务");
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.innerText && b.innerText.includes('机构服务'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1000));

        await browser.close();
    } catch(e) {
        console.error(e);
    }
    server.close();
});
