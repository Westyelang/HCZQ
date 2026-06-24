const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const REPORT_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700;900&display=swap');
  body {
    font-family: 'Noto Sans SC', 'SimSun', 'Microsoft YaHei', sans-serif;
    margin: 0;
    padding: 48px 52px;
    color: #1a1a1a;
    font-size: 14px;
    line-height: 1.8;
    background: #fff;
  }
  .header {
    text-align: center;
    margin-bottom: 36px;
    padding-bottom: 24px;
    border-bottom: 2px solid #8B7355;
  }
  .header h1 {
    font-size: 26px;
    font-weight: 900;
    margin: 0 0 8px 0;
    color: #1a1a1a;
    letter-spacing: 2px;
  }
  .header .subtitle {
    font-size: 13px;
    color: #8B7355;
    font-weight: 700;
    margin: 4px 0;
  }
  .meta-line {
    font-size: 12px;
    color: #666;
    margin-top: 12px;
  }
  h2 {
    font-size: 17px;
    font-weight: 900;
    margin: 28px 0 14px 0;
    padding-bottom: 6px;
    border-bottom: 1px solid #e5e0d8;
    color: #1a1a1a;
  }
  h3 {
    font-size: 15px;
    font-weight: 700;
    margin: 20px 0 10px 0;
    color: #333;
  }
  h4 {
    font-size: 14px;
    font-weight: 700;
    margin: 14px 0 6px 0;
    color: #444;
  }
  p {
    margin: 6px 0;
    text-align: justify;
  }
  .highlight {
    font-weight: 700;
    color: #8B7355;
  }
  .negative {
    color: #dc2626;
    font-weight: 700;
  }
  .positive {
    color: #16a34a;
    font-weight: 700;
  }
  .section-break {
    border: none;
    border-top: 1px dashed #ddd;
    margin: 24px 0;
  }
  .metric-row {
    display: flex;
    gap: 16px;
    margin: 12px 0;
  }
  .metric-card {
    flex: 1;
    background: #faf8f5;
    border: 1px solid #e5e0d8;
    border-radius: 8px;
    padding: 12px 14px;
    text-align: center;
  }
  .metric-card .label {
    font-size: 11px;
    color: #8B7355;
    font-weight: 700;
  }
  .metric-card .value {
    font-size: 20px;
    font-weight: 900;
    color: #1a1a1a;
    margin: 4px 0;
  }
  .metric-card .change {
    font-size: 11px;
    font-weight: 700;
    color: #dc2626;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 12px 0;
    font-size: 12px;
  }
  th {
    background: #faf8f5;
    color: #8B7355;
    font-weight: 700;
    padding: 8px 10px;
    text-align: left;
    border-bottom: 2px solid #e5e0d8;
  }
  td {
    padding: 8px 10px;
    border-bottom: 1px solid #f0ece6;
  }
  .footer {
    text-align: center;
    font-size: 11px;
    color: #999;
    margin-top: 36px;
    padding-top: 16px;
    border-top: 1px solid #e5e0d8;
  }
  ul {
    margin: 6px 0;
    padding-left: 20px;
  }
  li {
    margin: 4px 0;
  }
</style>
</head>
<body>

<div class="header">
  <h1>华创证券经营分析报告</h1>
  <div class="subtitle">华创证券 · 管理支持智能体</div>
  <div class="meta-line">报告期：2026年1月1日 — 2026年3月31日 | 报告对象：公司董事会、经营管理层 | 报告生成方式：基于华创·自动驾驶大模型经营分析原子模型自动生成</div>
</div>

<div class="metric-row">
  <div class="metric-card">
    <div class="label">营业收入</div>
    <div class="value">6.19亿</div>
    <div class="change">同比+0.94亿 ↑17.90%</div>
  </div>
  <div class="metric-card">
    <div class="label">营业支出</div>
    <div class="value">4.74亿</div>
    <div class="change">同比+0.01亿 ↑0.21%</div>
  </div>
  <div class="metric-card">
    <div class="label">净利润</div>
    <div class="value">1.08亿</div>
    <div class="change">同比+0.69亿 ↑175.55%</div>
  </div>
</div>

<h2>一、业绩概览</h2>
<p>公司实现营业收入<span class="highlight">6.19亿元</span>，同比增长17.90%；实现归母净利润<span class="highlight">1.08亿元</span>，同比增长175.55%；无环比数据不填写环比。</p>
<p>从收入结构来看，自营资本类业务贡献最大，总收益<span class="highlight">3.12亿元</span>，占总营收50.40%，较去年同期显著提升；经纪业务收入<span class="highlight">1.23亿元</span>，同比增长28.81%，无成交量萎缩下行情况；资管业务收入<span class="highlight">0.14亿元</span>，同比增长7.87%，管理规模稳步增长；投行业务收入<span class="highlight">0.29亿元</span>，同比<span class="negative">大幅下滑46.82%</span>，承销规模收缩拖累收入确认。</p>
<p><strong>核心结论：</strong>公司营收、净利润同步大幅增长，固收自营业务成为核心增长引擎，经纪、代销、分仓业务实现稳步增收，但投行业务大幅下滑、权益与另类投资亏损，业务结构不均衡，盈利效率低于行业平均。</p>

<h2>二、各业务线经营分析</h2>

<h3>（一）经纪业务</h3>
<p>本季度经纪业务实现收入<span class="highlight">1.23亿元</span>，同比增长28.81%。股基交易额市占率为0.43%，同比下降1.38个百分点。</p>
<p><strong>积极因素：</strong>托管证券市值1661.61亿元，同比增长23.1%；两融期末配资规模77.88亿元，同比增长13.53%。</p>
<p><span class="negative">不利因素：</span>行业佣金持续内卷，综合佣金率降至万分之2.98，同比下降20.5%，市占率同步走低。</p>
<p><strong>行动建议：</strong>一是加快推动投顾服务体系建设，提升高净值客户粘性；二是优化线上获客转化漏斗，降低单客获客成本。</p>

<h3>（二）资产管理业务</h3>
<p>本季度资管业务实现收入<span class="highlight">0.14亿元</span>，同比增长7.87%。期末管理资产规模（AUM）达到492.37亿元。</p>
<p><strong>行动建议：</strong>持续发力"固收+"产品线，强化权益投资能力建设；加快公募化转型进度，丰富产品供给。</p>

<h3>（三）投资银行业务</h3>
<p>本季度投行业务实现收入<span class="highlight">0.29亿元</span>，同比<span class="negative">下降46.82%</span>。完成股权定增融资项目2个，承销金额3.59亿元；完成债权主承项目12个，承销金额34.18亿元。</p>
<p><strong>行动建议：</strong>重点深挖省内科创、绿色、城投企业融资需求，补充中长期债券项目储备；加强与研究所联动，提升定价能力和销售能力。</p>

<h3>（四）自营业务</h3>
<p>本季度资本类自营综合收益<span class="highlight">3.12亿元</span>，综合收益率5.90%，同比提升0.84pct，为公司贡献主要增量利润。</p>
<ul>
  <li><span class="negative">权益自营：</span>股票+另类投资年化收益率分别为-0.06%、-0.29%，一季度小幅亏损，波段操作踏空市场反弹；</li>
  <li><span class="positive">固收自营：</span>债券投资年化收益率11.40%，持仓以AAA、AA级信用债为主，久期管理灵活；</li>
</ul>
<p><strong>行动建议：</strong>建立标准化止盈止损机制控制权益仓位波动风险；加大FICC、做市业务布局，丰富固收自营收入来源。</p>

<h2>三、成本与效率分析</h2>
<p>本季度公司总成本<span class="highlight">4.74亿元</span>，同比增长0.21%，成本收入比为77%，较去年同期90%下降13个百分点。</p>
<ul>
  <li><strong>人力成本：</strong>3.47亿元，占总支出73.21%，同比增长10.10%，主要受年度绩效集中计提影响。</li>
  <li><strong>销售费用：</strong>0.41亿元，占总支出8.65%，同比增长41.90%。</li>
  <li><strong>运营费用：</strong>固定费用0.75亿元，占总支出15.82%，同比下降21.78%；IT投入0.81亿元，IT投入收入比13.2%，显著高于行业7.12%。</li>
</ul>
<p><strong>行动建议：</strong>启动"降本增效"专项行动，持续压降非刚性开支；优化绩效计提分摊机制，优化人员结构。</p>

<h2>四、行业对标分析</h2>
<table>
  <tr><th>指标</th><th>公司</th><th>行业均值</th><th>差距说明</th></tr>
  <tr><td>ROE</td><td>0.67%</td><td>1.70%</td><td>低于东北证券1.98%、南京证券1.24%，受权益、投行亏损拖累</td></tr>
  <tr><td>营业收入</td><td>6.19亿元</td><td>9.44亿元</td><td>营收行业排名47位</td></tr>
  <tr><td>净利润</td><td>1.08亿元</td><td>3.82亿元</td><td>净利润排名68位</td></tr>
</table>

<h2>五、风险提示与预警</h2>
<ul>
  <li><strong>市场风险：</strong>权益投资波段操作踏空行情，股票、另类投资合计亏损0.03亿元，收益波动幅度大。</li>
  <li><strong>信用风险：</strong>两融规模持续扩张，需持续监控客户维持担保比例。</li>
  <li><strong>合规风险：</strong>常态化开展全员合规培训，强化一线员工适当性、反洗钱管理。</li>
  <li><strong>操作风险：</strong>IT投入占收入比远超行业均值，需推进核心交易系统稳定运维。</li>
</ul>

<h2>六、战略落地进展</h2>
<ul>
  <li>数字化转型：IT系统（恒生、同花顺）持续投入，AI智能体、投研系统处于落地推进阶段；</li>
  <li>客户分层运营：财富买方投顾体系搭建中，两融、私募机构客户分层服务逐步落地；</li>
  <li>产品线拓展：资管"固收+"、投行绿色/科创债产品储备推进；</li>
  <li>人才队伍建设：固收、研究所团队盈利稳定，投行、权益条线人才缺口待补充。</li>
</ul>

<h2>七、下阶段重点工作</h2>
<ol>
  <li><strong>稳住经纪业务基本盘。</strong>加大投顾服务投入，提升客户留存率和活跃度。</li>
  <li><strong>加快投行业务项目落地。</strong>深挖贵州本地产业、城投客户，扭转收入下滑态势。</li>
  <li><strong>控制自营业务风险敞口。</strong>规范权益交易止盈止损机制，均衡固收、权益资产配置。</li>
  <li><strong>深化成本管控。</strong>持续压降非必要固定开支，优化绩效计提节奏。</li>
  <li><strong>推进数字化战略落地。</strong>加快各业务智能体上线，赋能财富、投行、自营全业务线。</li>
</ol>

<div class="footer">
  华创证券 · 2026年6月 | 商业秘密 · INTERNAL USE ONLY
</div>

</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ 
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  });
  const page = await browser.newPage();
  await page.setContent(REPORT_HTML, { waitUntil: 'networkidle0' });
  
  const outputDir = path.resolve(__dirname, 'public', '合作报告');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  await page.pdf({
    path: path.join(outputDir, '华创证券经营分析报告.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span style="font-size:9px;color:#999;margin-left:15mm;">华创证券经营分析报告 · 2026年6月</span>',
    footerTemplate: '<span style="font-size:9px;color:#999;margin:0 auto;">第 <span class="pageNumber"></span> 页 / 共 <span class="totalPages"></span> 页</span>',
  });
  
  await browser.close();
  console.log('PDF generated: 华创证券经营分析报告.pdf');
})();
