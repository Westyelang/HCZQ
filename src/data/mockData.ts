export const now = new Date();
export const _formatDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const todayStr = _formatDate(new Date(now));
export const tomorrowStr = _formatDate(new Date(now.getTime() + 86400000));
export const dayAfterStr = _formatDate(new Date(now.getTime() + 86400000 * 2));

export const todayTasks = [
  {
    id: 10001,
    date: todayStr,
    title: "业务集中用资响应",
    type: "业务机会类",
    source: "资金团队",
    desc: "本月以来，资本市场受政策鼓舞大幅上涨，权益投资、两融融资业务分别增加用资5亿元、10亿元，且仍有进一步增加趋势，拟通过发行短期融资券及公司债、委托开展债券回购、盘活存量资产等方式及时保障，预计筹措资金25亿元。",
    priority: "应急",
    priorityColor: "red",
    updateStr: "刚刚",
    metrics: [],
    decisionRequired: "【筹资预案】请决策行动：",
    customDesc:
      "【用资预测】\n资本市场活跃度提升带来权益与两融业务的显著资金缺口，预计未来一周可能还需补充10亿-15亿资金。\n\n【筹资预案】\n1. 优先通过债券回购等高流动性工具融入5-10亿元短期资金。\n2. 启动新一期短融及公司债发行准备工作，锁定长期额度预计15亿元。\n3. 在资金、财务等团队间建立日频头寸监控和资金筹集协调机制。",
    decisions: [
      {
        label: "确认派发任务",
        action: "primary",
        desc: "向资金、投行、销交、固收、投交等团队分派资金筹措任务。",
      },
      {
        label: "暂缓处理",
        action: "secondary",
        desc: "人工介入核实筹措细节。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】资金团队发起资金筹措建议",
        originalText: "资金团队发起资金筹措建议",
        status: "completed",
      },
      {
        title: "【组织】拟向资金、投行、销交、固收、投交等团队分派任务",
        originalText:
          "（当前）：拟向资金、投行、销交、固收、投交等团队分派任务",
        status: "pending",
      },
      {
        title: "【跟踪】等待执行跟踪",
        originalText: "等待跟踪进展",
        status: "future",
      },
      {
        title: "【反馈】等待执行反馈",
        originalText: "等待反馈及归档",
        status: "future",
      },
    ],
  },
  {
    id: 9991,
    date: todayStr,
    title: "科创债新规发布：申请科创债券发行",
    priority: "应急",
    priorityColor: "red",
    desc: "5月7日，人行、证监会联合发布关于支持发行科技创新债券有关事宜的公告，新增证券公司作为发行主体，募集资金用于支持科创领域发展。为响应监管号召、发挥贵州本土券商服务实体经济效能，结合公司流动性需要，拟申请科创债券发行。",
    customDesc:
      "【发起】资金团队发起科创债发行方案建议\n\n【组织（当前）】拟向资金、投行、销交、固收等团队分派任务。\n\n【反馈】等待认领与方案反馈。\n\n【跟踪】持续关注进度。",
    metrics: [],
    updateStr: "刚刚",
    type: "监管响应",
    decisionRequired: "【指令签发】请决策行动路线：",
    decisions: [
      {
        label: "向资金、投行、销交、固收等团队签发并协同",
        action: "primary",
        desc: "一键拉起跨条线联席协同组并下发专项任务。",
      },
      {
        label: "暂缓处理",
        action: "default",
        desc: "暂时挂起此项应对任务。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】资金团队发起科创债发行方案建议",
        originalText: "资金团队发起科创债发行方案建议",
        status: "completed",
      },
      {
        title: "【组织】拟向资金、投行、销交、固收等团队分派任务",
        originalText: "（当前）：拟向资金、投行、销交、固收等团队分派任务。",
        status: "pending",
      },
      {
        title: "【反馈】等待执行反馈",
        originalText: "需等待各相关部门认领任务并反馈初步可行性及方案规划。",
        status: "future",
      },
      {
        title: "【跟踪】持续关注进度",
        originalText: "追踪方案推进执行情况并进行归档。",
        status: "future",
      },
    ],
  },
  {
    id: "todo_9994",
    date: todayStr,
    title: "红利资产投资执行异常",
    priority: "督办",
    priorityColor: "red",
    desc: "根据公司资债会要求，XX团队需推动红利资产投资，增厚利润，相关资金已划付到位。截至目前，XX团队仍未采取投资动作，错过市场的红利公告期，拟请其反馈自查报告。",
    customDesc:
      "【识别】公司大模型识别协同异常\n\n【督办（当前）】拟向XX团队派发任务\n\n【反馈】等待反馈",
    metrics: [],
    updateStr: "刚刚",
    type: "协同异常",
    decisionRequired: "【行动建议】请决策行动：",
    decisions: [
      {
        label: "下发督办任务单",
        action: "primary",
        desc: "向XX团队发函，要求限期内提交自查报告与后续计划。",
      },
      {
        label: "暂缓处理",
        action: "default",
        desc: "继续观察投资团队动向。",
      },
    ],
    customTimeline: [
      {
        title: "【识别】公司大模型识别协同异常",
        originalText: "公司大模型识别到资金闲置，可能错失投资红利期",
        status: "completed",
      },
      {
        title: "【督办】拟向XX团队派发任务",
        originalText: "（当前）：向XX团队派发任务，请求提交后续应对措施",
        status: "pending",
      },
      {
        title: "【反馈】",
        originalText: "等待XX团队提交自查情况",
        status: "future",
      },
    ],
  },
  {
    id: 1,
    date: todayStr,
    title: "资金头寸调度：应对季末LCR预警",
    priority: "极高",
    priorityColor: "red",
    desc: "资金运营部预警：受市场波动影响，自营业务资金占用日均新增额超预期。预计月末流动性覆盖率(LCR)将逼近125%的内部预警红线。需紧急研判同业负债及融资工具调拨计划，确保各项流动性指标安全平稳过峰。",
    customDesc:
      "【头寸损益推演】\n若按当前用资速率，月末资金缺口最高可达12.5亿元。\n若开展公开市场正回购：预估占用优质流动性资产30%，资金成本约2.15%，时效性极高，无碍LCR分子端。\n若约束自营用资：可能影响当季自营绝对收益，但最利于风控。\n\n【资金运营部核心建议】\n采用组合策略：优先压降非生息资产占用，辅助定向融入短期资金。",
    metrics: [
      { label: "缺口预测", value: "约12.5亿" },
      { label: "预警指标", value: "LCR逼近红线" },
      { label: "落实节点", value: "本月末" },
    ],
    updateStr: "09:00",
    type: "资金调度",
    decisionRequired: "【资金运营部】请指示后续防风与补流策略：",
    decisions: [
      {
        label: "开展正回购融入短期资金，补充备付头寸",
        action: "primary",
        desc: "面向非银机构紧急开展正回购交易，以较低成本快速获取大额短期流动性。",
      },
      {
        label: "即日起严格限制业务线新增大额用资申请",
        action: "secondary",
        desc: "由财务部联动，对自营、融券等高消耗条线的大额出款权限予以阶段性熔断或冻结。",
      },
    ],
  },
  {
    id: 2,
    date: todayStr,
    title: "合并报表资产减值测算异常联查预案",
    priority: "高",
    priorityColor: "amber",
    desc: "计划财务部预警：在进行本月合并报表测试演算时，部分子公司“长期股权投资”参数取值异常，需立刻进行业财核准以免影响披露。",
    customDesc:
      "【多维报表影响面评估】\n异常源于某子公司近期所投项目估值大幅下调，但母公司测算模型未实时更新折现率及期后事项参数。\n若切回人工覆核并引入外部审计：耗时超36小时，但可保结账合规绝对精准。\n\n【计财部穿透建议】\n立刻提级联动子公司财务总监，实地进行底稿交叉验证。",
    metrics: [
      { label: "触发预警", value: "财务模型偏离" },
      { label: "异常科目", value: "长期股权投资" },
      { label: "阻断风险", value: "延误对外披露" },
    ],
    updateStr: "11:15",
    type: "报表质控",
    decisionRequired: "【计财审批】请决策异常穿透途径：",
    decisions: [
      {
        label: "下达现场专班组建指令，核准底层单据",
        action: "primary",
        desc: "集中相关子公司财务主管至总部进行实地联查核对，从源头排查并修正减值模型折现率设置。",
      },
      {
        label: "暂停自动化出表，邀请外部审计前置把关",
        action: "secondary",
        desc: "牺牲核算组时效性换取合规底线，由四大会计师就当前的减值迹象提供专项意见。",
      },
    ],
  },
  {
    id: 5,
    date: todayStr,
    title: "下一年度全面经营预算管理编制大纲下发",
    priority: "高",
    priorityColor: "amber",
    desc: "总裁办计财部联合通知：下年度全司资源配置及各版块成本约束目标要求划定，需向各平台下发预算大纲，正式督办财务指标分解。",
    customDesc:
      "【资源分配战略降本演算】\n历史两年三项费用呈顺周期高企。\n若实施全局降本10%：释放自由现金约3.2亿，可增配至金融科技转型。\n\n【统筹预算基调建议】\n采取“紧日子”策略：严控中后台开支；但针对创新前台可设立“以效定额”的红利资金池。",
    metrics: [
      { label: "实施范围", value: "全司各级组织" },
      { label: "核心诉求", value: "收紧三费结构" },
      { label: "首轮方案", value: "预计本月底前" },
    ],
    updateStr: "16:55",
    type: "战略规划",
    decisionRequired: "【经管会】请批复大纲核心导向基调：",
    decisions: [
      {
        label: "颁布严格“降本增效”基准，缩减非核心基建投入",
        action: "primary",
        desc: "向各机构传导寒气，大幅收紧差旅及宣发开支，优先倾斜高产出投研能力建设。",
      },
      {
        label: "稳健基准下，向业务前端倾斜设立专项激励盘",
        action: "secondary",
        desc: "拨付特别专项拨备资金，用于持续吸纳同业高端合伙人和顶尖承做团队。",
      },
    ],
  },
  {
    id: 6,
    date: tomorrowStr,
    title: "资金运营部：同业授信与白名单年度重检",
    priority: "常规审阅",
    priorityColor: "amber",
    desc: "量化复核各大银行与非银机构的当年发生违约风险事件，根据风控引擎下调两家城商行的拆借授信与持仓限额。",
    updateStr: "明日 10:00",
  },
  {
    id: 7,
    date: tomorrowStr,
    title: "办公室：核心营业部空置率与降本退租诊断",
    priority: "重要统筹",
    priorityColor: "amber",
    desc: "统筹全国108家网点的租约台账，联动行政部门圈定高溢价老旧职场，讨论撤并裁转或压降外包物业面积方案。",
    updateStr: "明日 14:00",
  },
  {
    id: 8,
    date: dayAfterStr,
    title: "计财资金联动：承销监管资金打款专户绿色通道",
    priority: "业务协同",
    priorityColor: "red",
    desc: "由于大型城投债发行的限期紧迫性，需计财、资金联合为对应发行主体跨行极速开立监管共管户的统筹。",
    updateStr: "后天 09:30",
  },
  {
    id: 9,
    date: _formatDate(new Date(now.getTime() + 86400000 * 3)),
    title: "风控/办公室：新一代印控系统(电子签)强切换通报会",
    priority: "常规落实",
    priorityColor: "amber",
    desc: "针对分公司频发的大额合同滞后补章行为，自下月起刚性切换至区块链可信电子签环境并举办线上宣讲。",
    updateStr: "14:00",
  },
  {
    id: 10,
    date: _formatDate(new Date(now.getTime() - 86400000)),
    title: "资金系统数智化：跨机构超额度穿透预警联调",
    priority: "里程碑",
    priorityColor: "amber",
    desc: "完成新版资金中台对前后台隔离的穿透性验证，可毫秒级防范同一发行人不同账户组合并超买引发的头寸超限。",
    updateStr: "昨天 09:00",
  },
  {
    id: 11,
    date: _formatDate(new Date(now.getFullYear(), now.getMonth(), 5)),
    title: "财务总监联席会：月度社会融资成本及流动性缺口复盘",
    priority: "常规会议",
    priorityColor: "amber",
    desc: "聚焦自营拆借资金成本与投资收益之间的核心利差，剖析短借长配的期限错配程度和月均备付金存量极值。",
    updateStr: "15:00",
  },
  {
    id: 12,
    date: _formatDate(new Date(now.getFullYear(), now.getMonth(), 15)),
    title: "业财一体化：差旅及智能商采OCR直连报废演练",
    priority: "核心升级",
    priorityColor: "blue",
    desc: "检验业财系统中发票验真插件防篡改拦截率，保障公司无纸化、免贴票的智能费控全流程顺利跑通。",
    updateStr: "22:00",
  },
  {
    id: 13,
    date: _formatDate(new Date(now.getFullYear(), now.getMonth(), 28)),
    title: "前台部门“效能白皮书”：创收KPI与成本耗损对比表发布",
    priority: "总结汇报",
    priorityColor: "amber",
    desc: "财务协同人力对全业务线的真实利润兑现进行硬性归因，排查虚空确收但占据大量业务招待核销的异常情况。",
    updateStr: "17:00",
  },
];

export const rcTasks: any[] = [
  {
    id: 1,
    title: "业务集中用资响应",
    type: "业务机会类",
    source: "资金团队",
    desc: "本月以来，资本市场受政策鼓舞大幅上涨，权益投资、两融融资业务分别增加用资5亿元、10亿元，且仍有进一步增加趋势，拟通过发行短期融资券及公司债、委托开展债券回购、盘活存量资产等方式及时保障，预计筹措资金25亿元。",
    priority: "应急",
    priorityFormat: "text-red-500 bg-red-50 border-red-100",
    time: "刚刚",
    customDesc:
      "【用资预测】\n资本市场活跃度提升带来权益与两融业务的显著资金缺口，预计未来一周可能还需补充10亿-15亿资金。\n\n【筹资预案】\n1. 优先通过债券回购等高流动性工具融入5-10亿元短期资金。\n2. 启动新一期短融及公司债发行准备工作，锁定长期额度预计15亿元。\n3. 在资金、财务等团队间建立日频头寸监控 and 资金筹集协调机制。",
    customDecisions: [
      {
        label: "确认派发任务",
        action: "primary",
        desc: "向资金、投行、销交、固收、投交等团队分派资金筹措任务。",
      },
      {
        label: "暂缓处理",
        action: "secondary",
        desc: "人工介入核实筹措细节。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】资金团队发起资金筹措建议",
        originalText: "资金团队发起资金筹措建议",
        status: "completed",
      },
      {
        title: "【组织】拟向资金、投行、销交、固收、投交等团队分派任务",
        originalText:
          "（当前）：拟向资金、投行、销交、固收、投交等团队分派任务",
        status: "pending",
      },
      {
        title: "【跟踪】等待执行跟踪",
        originalText: "等待跟踪进展",
        status: "future",
      },
      {
        title: "【反馈】等待执行反馈",
        originalText: "等待反馈及归档",
        status: "future",
      },
    ],
  },
  {
    id: 9991,
    title: "科创债新规发布",
    type: "监管响应",
    source: "资金团队",
    desc: "5月7日，人行、证监会联合发布关于支持发行科技创新债券有关事宜 of 公告，新增证券公司作为发行主体，募集资金用于支持科创领域发展。为响应监管号召、发挥贵州本土券商服务实体经济效能，结合公司流动性需要，拟申请科创债券发行。",
    priority: "应急",
    priorityFormat: "text-red-500 bg-red-50 border-red-100",
    time: "刚刚",
    customDesc:
      "【影响评估】\n监管层鼓励证券公司以发行主体身份参与科创债市场，此举为公司拓展低成本长期资金来源提供了全新的政策窗口。不仅有助于优化负债结构，更符合公司作为贵州本土券商服务实体经济、支持硬科技产业的战略导向。\n\n【响应策略】\n建议第一时间跟进政策细则并开展筹备工作。需要资金团队进行流动性缺口及资金成本评估，投行团队跟进发行条件论证，销交及固收团队评估 market 偏好与投资者意向，力图成为首批发行人之一。",
    customTimeline: [
      {
        title: "【发起】资金团队发起科创债发行方案建议",
        originalText: "资金团队发起科创债发行方案建议",
        status: "completed",
      },
      {
        title: "【组织】拟向资金、投行、销交、固收等团队分派任务",
        originalText: "（当前）：拟向资金、投行、销交、固收等团队分派任务。",
        status: "pending",
      },
      {
        title: "【反馈】等待反馈",
        originalText: "等待执行反馈",
        status: "future",
      },
      {
        title: "【跟踪】持续关注",
        originalText: "持续跟踪进度",
        status: "future",
      },
    ],
    customDecisions: [
      {
        label: "一键通报并调度 (跨条线组)",
        action: "primary",
        desc: "向资金、投行、销交、固收等团队分派申报协同任务。",
      },
      {
        label: "退回方案",
        action: "secondary",
        desc: "向发起方回退，要求重新修订发行建议。",
      },
    ],
  },
  {
    id: 3,
    title: "央行互换便利组织",
    type: "政策响应类",
    source: "公司大模型",
    desc: "X月10日，央行发布公告创设互换便利，支持券商等机构获取资金、增持股票。为响应监管号召，公司拟申请互换便利准入，并由资金、固收等团队协同推动工具落地。",
    priority: "应急",
    priorityFormat: "text-red-500 bg-red-50 border-red-100",
    time: "1小时前",
    customDesc:
      "【政策红利评估】\n央行互换便利（SFISF）提供低成本流动性，有助于公司在不占用额外现金流的情况下，盘活沉淀资产扩大权益投资。\n\n【互换便利推进路线】\n1. 对接外部申报流程与材料要求。\n2. 整理梳理符合互换要求的低流动性底层资产清单进行质押评估。\n3. 结合获取资金额度，拟定高股息及红利资产的增持计划，提升资金生息效率。",
    customDecisions: [
      {
        label: "督促回函跟踪",
        action: "primary",
        desc: "系统自动向相关团队下发进度询问，并跟踪央行、证监局回函情况。",
      },
      {
        label: "持续观望",
        action: "secondary",
        desc: "暂不干预，保持现状继续等待。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】公司大模型识别，经资金团队确认后发起",
        originalText: "公司大模型识别，经资金团队确认后发起",
        status: "completed",
      },
      {
        title: "【组织】已向资金、固收等团队派发任务，提交申请",
        originalText:
          "已向资金、固收、投交、权益等团队派发任务，梳理机制，提交申请",
        status: "completed",
      },
      {
        title: "【跟踪】待央行、证监局回函",
        originalText: "（当前）：待央行、证监局回函",
        status: "pending",
      },
      {
        title: "【反馈】等待反馈归档",
        originalText: "等待申请获准及反馈",
        status: "future",
      },
    ],
  },
  {
    id: "todo_9993",
    title: "2026年公司债券（第一期）发行",
    priority: "重要",
    priorityFormat: "text-amber-500 bg-amber-50 border-amber-100",
    desc: "公司6月中下旬陆续兑付存量负债15亿元，存在头寸缺口，建议通过发行公司债及时补充资金。",
    customDesc:
      "【智能分析与预案研判】\n智能体监控到6月中下旬即将到期15亿元存量负债，形成资金缺口预警。结合当前公司债券剩余可用批文额度及市场利率走势，智能体自动计算建议：发行3/5年期互拨债券，预估票面利率具较强吸引力。资金团队已确认该补充方案。",
    time: "进行中",
    type: "债券发行",
    source: "资金团队",
    decisionRequired: "【督导协调】发行推进：",
    decisions: [
      {
        label: "催促材料备案与跟进询价",
        action: "primary",
        desc: "对各相关业务部下达推进要求。",
      },
      {
        label: "保持观望",
        action: "default",
        desc: "当前进度正常，观察下一步报告。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】大模型提出建议，资金团队并确认发起",
        originalText:
          "公司大模型识别到头寸缺口，提出负债融资方案建议，经资金团队确认后发起",
        status: "completed",
      },
      {
        title: "【审批】公司高管同意",
        originalText: "公司高管已审批同意",
        status: "completed",
      },
      {
        title: "【组织】分派任务至各团队",
        originalText: "已向资金、投行、销交等团队派发任务",
        status: "completed",
      },
      {
        title: "【跟踪】准备材料与销售询价",
        originalText:
          "（当前）投行团队定稿无异议并撰写发行备案材料，销交团队按照建议区间询价",
        status: "pending",
      },
      {
        title: "【反馈】发行闭环",
        originalText: "发行登记及规模清算反馈归档",
        status: "future",
      },
    ],
  },
  {
    id: "todo_3",
    title: "融汇金信并购组织",
    priority: "重要",
    priorityFormat: "text-amber-500 bg-amber-50 border-amber-100",
    desc: "公司正在研究融汇金信股权收购事项，补充公司AI建设能力。拟请风险、财务、技术等团队进场摸底调查。",
    customDesc:
      "【收购标的评估】\n融汇金信作为行业内成熟 of AI与风控数据解决方案商，业务具有较优的技术壁垒，符合公司通过AI赋能中前台交易与财富管理的科技化战略。\n\n【尽职调查实施策略】\n本轮联合尽调拟组织财务、法务、风险、金融科技与技术等专业工作组。财务组重点核实过往三年财务数据、营收质量及债务结构；技术与科技组对核心大模型架构、数据合规性等进行摸底；业务组论证收购后业务协同及降本增效空间。",
    time: "进行中",
    type: "并购重组",
    source: "办公室",
    decisionRequired: "【指令签发】请决策行动路线：",
    decisions: [
      {
        label: "签发联合尽调指令",
        action: "primary",
        desc: "签发正式文件，从风控、计财、金融科技、相关业务条线抽调骨干，即日进场。",
      },
      {
        label: "暂缓并购并核实审计细节",
        action: "secondary",
        desc: "要求党办对融汇金信目前的未结诉讼等合规瑕疵先行审计确认。",
      },
    ],
    customTimeline: [
      {
        title: "【发起】办公室提交并购合并动议与尽调方案",
        originalText:
          "办公室向执委会提呈申请，筹划通过股权收购形式获取AI核心竞争力部署。",
        status: "completed",
      },
      {
        title: "【组织】董事会战略发展委员会完成初步论证",
        originalText: "已完成战略相符度初核，同意启动工作组抽调拟制。",
        status: "completed",
      },
      {
        title: "【跟踪】拟面向集团风控、财务、金融科技派发派驻工作指令",
        originalText:
          "（当前）办公室已拟好《联合尽职调查指令草案》，待签发流转到业务及后台风控落实进场。",
        status: "pending",
      },
      {
        title: "【反馈】反馈专项调查报告",
        originalText: "相关业务单元配合完成尽职调查报告及对价评估反馈归档",
        status: "future",
      },
    ],
  },
];

export const detailedAbnormalAlerts = [
  {
    id: "alert-new",
    level: "high",
    title: "疑似代客理财",
    category: "贵阳北京路证券营业部·叶X",
    desc: "经分析，贵阳北京路证券营业部叶X正在使用本人电子设备登录客户李X金汇理财平台账户买卖理财产品，疑似代客交易，相关情况已同步推送员工及营业部负责人，请及时处理。",
    dueStr: "待处理",
    priorityText: "情况说明",
    decisions: [
      {
        label: "查看情况说明",
        action: "primary",
        desc: "员工情况说明：系客户当时未携带智能手机，不便进行相关操作，本人将手机借由客户李X操作，买卖行为均为客户自行操作。负责人反馈：已调阅当日监控... [点击显示完整情况说明]",
      },
      {
        label: "要求合规风控介入",
        desc: "同步推送风险管理部，要求进行现场人工访谈和多维交叉验证",
      },
    ],
    customTimeline: [
      {
        title: "【异常识别】",
        originalText: "检测到员工电子设备登录客户账户",
        status: "completed",
      },
      {
        title: "【消息分派】",
        originalText: "已同步推送营业部负责人和风控人员核实该情况",
        status: "completed",
      },
      {
        title: "【任务驱动】",
        originalText: "要求员工及负责人提交情况说明，风控人员核实情况说明",
        status: "completed",
      },
      {
        title: "【结果反馈】",
        originalText: "等待确认情况说明",
        status: "pending",
      },
    ],
  },
  {
    id: "alert-margin-fluctuation",
    level: "high",
    title: "两融余额大幅波动",
    category: "信用交易部",
    desc: "近一月两融余额下降超30%，已拟定研判方案初稿，请决策评估。",
    dueStr: "待处理",
    priorityText: "【自主保护预警】请决策两融质押风险研判方案：",
    decisions: [
      {
        label: "生成并提交研判方案初稿",
        action: "primary",
        desc: "启动该事项的跟进与处置督办，在20个工作日内向公司风控委员会提交解决方案。",
      },
      {
        label: "约谈信用大户/自律核查",
        desc: "对近期两融异常缩水和爆仓客户进行回访及风险排查。",
      },
    ],
    customTimeline: [
      {
        title: "【识别】两融余额异常波动",
        originalText:
          "5月19日至6月15日，两融余额遭遇短期剧烈波动，下降比例超过30.0%。",
        status: "completed",
      },
      {
        title: "【分派】信用交易部组织专项研判",
        originalText: "下达工单指令要求组织业务专家开展两融大额变动专项研判。",
        status: "pending",
      },
      {
        title: "【反馈】20个工作日提交最终解决方案",
        originalText: "提交解决方案并通过管理层审批，闭环该流程。",
        status: "future",
      },
    ],
  },
  {
    id: "alert-stoploss",
    level: "medium",
    title: "止盈止损预警",
    category: "权益投资部",
    desc: "权益投资部目前盈亏比例-16.05%，触发预警线(0.84)，需及时干预。",
    dueStr: "处理中",
    priorityText: "【自主保护预警】请采取以下止损合规措施：",
    decisions: [
      {
        label: "下达核查与整改通知",
        action: "primary",
        desc: "安排合规专员、财务部、技术部进场核查，并下达自律整改及风险对冲方案。",
      },
      {
        label: "限制增仓及高频交易",
        desc: "对权益投资部特定高风险投资组合限制不限方向之增仓资格，避免亏损失控。",
      },
    ],
    customTimeline: [
      {
        title: "【识别】盈亏比例突破预警阈值",
        originalText:
          "截至6月15日，权益投资部累计亏损比例过高，盈亏比例达-16.05%，已触发安全预警警戒线0.84。",
        status: "completed",
      },
      {
        title: "【分派】系统启动核查与风险预警",
        originalText:
          "系统已自动通过BIP风控流直接下达此工单，交由对应管理团队与风险审委会，状态标注为‘处理中’。",
        status: "pending",
      },
      {
        title: "【反馈】等待整改核查结论反馈",
        originalText:
          "等待投资部门提交投资仓位缩减、对冲防御或后续平仓方案以闭环该预警督办。",
        status: "future",
      },
    ],
  },
  {
    id: "alert-concentration",
    level: "high",
    title: "交易集中度过高",
    category: "投资交易部·XXX",
    desc: "成交占比达63%(超60%红线)，相关说明已提交并归档，无重大风险。",
    dueStr: "已处理",
    priorityText: "【自主保护预警】请决策交易集中度审计意见：",
    decisions: [
      {
        label: "合规说明归档",
        action: "primary",
        desc: "鉴于投资交易部XXX已提交充分合理的自查与免责业务说明，并且集中度偶发性超标已被控制，系统建议予以结案归档。",
      },
    ],
    customTimeline: [
      {
        title: "【监控】交易集中度突破阈值（突破60%红线）",
        originalText:
          "系统自动检测到在2026年5月期间，投资交易部XXX与XXX成交占用比例达到63.0%，超出60.0%红线预警阈值。",
        status: "completed",
      },
      {
        title: "【申报】提交合规交易自查与说明",
        originalText:
          "责任主管及当事人XXX成功根据系统催办指令，向风控合规团队提交了书面交易自查分析与不可避免集中交易的豁免说明。",
        status: "completed",
      },
      {
        title: "【审批】合规与风控部门审核通过",
        originalText:
          "合规风控组联合审查相关业务背景与提交的说明材料，确认事实无误，免予追究，对该异常予以闭环销号，标记为'已处理'。",
        status: "completed",
      },
    ],
  },
];

export const TABS = [
  {
    id: "经营分析",
    label: "经营分析",
    icon: "📊",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Bar%20chart/3D/bar_chart_3d.png",
    count: 1,
  },
  {
    id: "异常提醒",
    label: "异常提醒",
    icon: "🔍",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png",
    count: 2,
  },
  {
    id: "任务督办",
    label: "任务督办",
    icon: "🛡️",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Shield/3D/shield_3d.png",
    count: 2,
  },
  {
    id: "机构服务",
    label: "机构服务",
    icon: "💼",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Briefcase/3D/briefcase_3d.png",
    count: 2,
  },
];
