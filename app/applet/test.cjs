const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3001, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
        
        await page.goto('http://localhost:3001', { waitUntil: 'networkidle0' });
        
        console.log("clicking button");
        await page.evaluate(() => {
           const buttons = Array.from(document.querySelectorAll('button'));
           const btn = buttons.find(b => b.innerText.includes('机构服务'));
           if (btn) btn.click();
        });
        
        await new Promise(r => setTimeout(r, 1000));
        
        await browser.close();
    } catch(e) {
        console.error(e);
    }
    server.close();
});
