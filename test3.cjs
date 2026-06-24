const puppeteer = require('puppeteer');
const express = require('express');
const app = express();
app.use(express.static('dist'));
const server = app.listen(3003, async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
        
        await page.goto('http://localhost:3003', { waitUntil: 'networkidle0' });
        console.log("clicking all tabs slowly");
        
        const tabs = ['机构客户视角', '员工行为预警', '投教及舆情应对', '监管事务管理'];
        
        for (const tab of tabs) {
            console.log("clicking", tab);
            await page.evaluate((t) => {
                const buttons = Array.from(document.querySelectorAll('button'));
                const btn = buttons.find(b => b.innerText && b.innerText.includes(t));
                if (btn) btn.click();
            }, tab);
            await new Promise(r => setTimeout(r, 1000));
        }

        await browser.close();
    } catch(e) {
        console.error(e);
    }
    server.close();
});
