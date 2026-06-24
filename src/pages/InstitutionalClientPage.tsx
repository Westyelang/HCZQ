import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CARD_LOADING_STEPS,
  REPORT_PDF_FILES,
} from "../constants/institutionalClient";
import { downloadFile } from "../utils/download";
import {
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  ArrowRight,
  Shield,
  FileText,
  Zap,
  Send,
  Building,
  Check,
  Plus,
  HelpCircle,
  Filter,
  Copy,
  Forward,
  Mic,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  MessageSquare,
  X,
  RefreshCw,
  Trash2,
  Activity,
  Maximize2,
  Camera,
  Radio,
  ArrowUp,
  Download,
  Eye,
} from "lucide-react";

interface Client {
  id: string;
  name: string;
  level: "S" | "A" | "B" | "C";
  industry: "银行" | "保险" | "基金" | "其他";
  subIndustry: string;
  contribution: number; // in 万
  trend: "up" | "down" | "flat";
  trendRate: string;
  status: "正常" | "预警" | "关注";
  lastActive: string;
  alertMsg?: string;
  contactPerson: string;
  servicePerson?: string;
  needs: string[];
}

interface PipelineEvent {
  id: string;
  clientName: string;
  title: string;
  assignedTo: string;
  timeLimit: string;
  status: "completed" | "processing" | "delayed";
  aiRecommendation: string;
}

// Exactly mirroring the detailed screenshot contents
const initialClients: Client[] = [
  {
    id: "c1",
    name: "中国工商银行",
    level: "S",
    industry: "银行",
    subIndustry: "国有大行",
    contribution: 1250,
    trend: "up",
    trendRate: "8%",
    status: "正常",
    lastActive: "3天前",
    contactPerson: "宋行长 & 机构部 周某",
    needs: ["代销业务规模回补商议", "渠道中后台直连系统优化对接"],
  },
  {
    id: "c2",
    name: "中国建设银行",
    level: "S",
    industry: "银行",
    subIndustry: "国有大行",
    contribution: 980,
    trend: "up",
    trendRate: "10%",
    status: "正常",
    lastActive: "5天前",
    contactPerson: "周行长",
    needs: ["城投美元债主承销及分销额度商议", "银团再融资协议签署"],
  },
  {
    id: "c4",
    name: "招商银行",
    level: "S",
    industry: "银行",
    subIndustry: "股份制银行",
    contribution: 540,
    trend: "up",
    trendRate: "6%",
    status: "正常",
    lastActive: "3天前",
    contactPerson: "刘总 (同业部代表)",
    needs: ["定向集合资产管理计划托管托管上线评估"],
  },
  {
    id: "c5",
    name: "浦发银行",
    level: "A",
    industry: "银行",
    subIndustry: "股份制银行",
    contribution: 280,
    trend: "down",
    trendRate: "15%",
    status: "正常",
    lastActive: "刚刚",
    contactPerson: "张寒冰",
    servicePerson: "张绍兴（资金运营部）",
    needs: ["非银同业大额存款准入备忘录审批迟滞", "高管跨省拜访重新建联"],
  },
  {
    id: "c16",
    name: "兴业银行",
    level: "A",
    industry: "银行",
    subIndustry: "股份制银行",
    contribution: 350,
    trend: "up",
    trendRate: "4%",
    status: "正常",
    lastActive: "2天前",
    contactPerson: "赵燕、方丽（贵阳分行）",
    servicePerson: "童元珂",
    needs: ["多渠道债券借贷对接需求", "托管系统上线研判"],
  },
  {
    id: "c17",
    name: "广州农商行",
    level: "B",
    industry: "银行",
    subIndustry: "农商行",
    contribution: 110,
    trend: "up",
    trendRate: "5%",
    status: "正常",
    lastActive: "4天前",
    contactPerson: "林经理",
    needs: ["代销及同业资产配置合作会签进度"],
  },
  {
    id: "c18",
    name: "华润银行",
    level: "B",
    industry: "银行",
    subIndustry: "城商行",
    contribution: 95,
    trend: "flat",
    trendRate: "0%",
    status: "正常",
    lastActive: "6天前",
    contactPerson: "王行长",
    needs: ["同业授信额度再评估与追加支持流程"],
  },
  {
    id: "c15",
    name: "宁波银行",
    level: "B",
    industry: "银行",
    subIndustry: "城商行",
    contribution: 120,
    trend: "up",
    trendRate: "5%",
    status: "正常",
    lastActive: "4天前",
    contactPerson: "徐行长 & 金融市场部顾问",
    servicePerson: "普通员工",
    needs: ["城商行代销合作协议会签进度推进", "同业借款额度追加审批跟进"],
  },
  {
    id: "c19",
    name: "中山农商行",
    level: "C",
    industry: "银行",
    subIndustry: "农商行",
    contribution: 20,
    trend: "down",
    trendRate: "3%",
    status: "正常",
    lastActive: "12天前",
    contactPerson: "陈总",
    needs: ["基本账户开户及小额协议存款准入"],
  },
  {
    id: "c3",
    name: "易方达基金",
    level: "S",
    industry: "基金",
    subIndustry: "公募基金",
    contribution: 720,
    trend: "up",
    trendRate: "15%",
    status: "正常",
    lastActive: "2天前",
    contactPerson: "陈总 (市场部总监)",
    needs: ["新设ETF流动性做市商协议对接", "托管席位结算利率返息细节确认"],
  },
  {
    id: "c6",
    name: "华夏基金",
    level: "A",
    industry: "基金",
    subIndustry: "公募基金",
    contribution: 320,
    trend: "down",
    trendRate: "2%",
    status: "关注",
    lastActive: "20天前",
    alertMsg: "交易量同比下降18%",
    contactPerson: "王总秘",
    needs: ["券商结算模式(WMP)联合公关筹备"],
  },
  {
    id: "c7",
    name: "中国人寿",
    level: "A",
    industry: "保险",
    subIndustry: "保险公司",
    contribution: 380,
    trend: "up",
    trendRate: "3%",
    status: "正常",
    lastActive: "10天前",
    contactPerson: "邓总经理",
    needs: ["协议期存款到期集中代收代付确认"],
  },
  {
    id: "c8",
    name: "中信证券",
    level: "B",
    industry: "其他",
    subIndustry: "证券公司",
    contribution: 80,
    trend: "up",
    trendRate: "1%",
    status: "关注",
    lastActive: "25天前",
    contactPerson: "赵总 (非银融资主管)",
    needs: ["首发公募REITs托管佣金费率专项豁免批件说明"],
  },
  {
    id: "c9",
    name: "杭州工商信托",
    level: "C",
    industry: "其他",
    subIndustry: "信托公司",
    contribution: 15,
    trend: "down",
    trendRate: "8%",
    status: "关注",
    lastActive: "35天前",
    alertMsg: "到期资产信托接续阻滞",
    contactPerson: "钱总",
    needs: ["化解与接续方案提交审核进度推进"],
  },
  {
    id: "c10",
    name: "安贤私募",
    level: "C",
    industry: "基金",
    subIndustry: "私募基金",
    contribution: 7,
    trend: "up",
    trendRate: "5%",
    status: "正常",
    lastActive: "25天前",
    contactPerson: "孙合伙人",
    needs: ["极速柜台量化专线网络扩容评估"],
  },
  {
    id: "c11",
    name: "柏治投资",
    level: "C",
    industry: "基金",
    subIndustry: "私募基金",
    contribution: 5,
    trend: "down",
    trendRate: "2%",
    status: "正常",
    lastActive: "15天前",
    contactPerson: "郑总",
    needs: ["托管代销标准化协议模板签署"],
  },
  {
    id: "c12",
    name: "朗和基金",
    level: "C",
    industry: "基金",
    subIndustry: "私募基金",
    contribution: 2,
    trend: "up",
    trendRate: "16%",
    status: "正常",
    lastActive: "18天前",
    contactPerson: "吴经理",
    needs: ["新备案契约型阳光私募估值委托"],
  },
  {
    id: "c13",
    name: "长安责保",
    level: "C",
    industry: "保险",
    subIndustry: "保险公司",
    contribution: 0,
    trend: "flat",
    trendRate: "0%",
    status: "正常",
    lastActive: "长期未合作",
    contactPerson: "黄处长",
    needs: ["机构客户建档信息补录"],
  },
  {
    id: "c14",
    name: "兴银理财",
    level: "S",
    industry: "其他",
    subIndustry: "理财子公司",
    contribution: 450,
    trend: "up",
    trendRate: "8%",
    status: "正常",
    lastActive: "5天前",
    contactPerson: "同业及理财部",
    needs: [
      "新发公司债询价匹配与潜在推介",
      "股权白名单及无重大诉讼材料审计需求",
    ],
  },
];

const initialPipelines: PipelineEvent[] = [
  {
    id: "p1",
    clientName: "中国工商银行",
    title: "代销系统直联API数据传输协议核对",
    assignedTo: "金融科技部/渠道一部",
    timeLimit: "24小时内",
    status: "delayed",
    aiRecommendation:
      "【AI综合研判】工商银行因接口参数核对未达成一致，已卡单24小时。鉴于其为S级高贡献客户，建议：1. 启动代销降滑响应机制；2. 派遣技术骨干立即跨部门面谈，直接确认传输标准。",
  },
  {
    id: "p2",
    clientName: "浦发银行",
    title: "非银同业大额存款准入异常流程督办",
    assignedTo: "计划财务部/合规风控部",
    timeLimit: "限半日",
    status: "delayed",
    aiRecommendation:
      "【AI综合研判】该存款利率审批因 system风控阀激活导致拦截。考量其属于战略A级客户，建议：1. 启用绿道白名单豁免机制；2. 提请主管副总裁直接在线特别授权签批。",
  },
  {
    id: "p3",
    clientName: "易方达基金",
    title: "ETF流动性做市商备忘录最终签署",
    assignedTo: "金融市场部",
    timeLimit: "本周五前",
    status: "processing",
    aiRecommendation:
      "【AI综合研判】易方达本年度贡献优异。建议：加快纸质协议流转与线上印章授权，预计周四前完成，保障合作无缝落位。",
  },
];

const formatYYYYMMDD = (dStr: string) => {
  if (!dStr) return "";
  const parts = dStr.split(/[\/\-]/);
  if (parts.length === 3) {
    const y = parts[0];
    const m = parts[1].padStart(2, "0");
    const d = parts[2].padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  return dStr;
};

const CIB_COOPERATION_REPORT_TEXT = `兴业银行合作报告

一、合作情况
兴业银行为A级机构客户，主要业务涵盖购买债券、购买融资工具、固收业务等。

（一）授信额度
与兴业银行及兴银理财授信额度合计35亿元，已使用28亿元，额度使用率达到80%，已用额度长期处于接近满量状态。

（二）融入资金
·购买债券。兴业银行累计购买公司债券3只，金额3.0亿元；次级债券1只，金额0.5亿元，均主要通过兴银理财落地。截至目前，持有存续债券2.0亿元。
·购买融资工具。兴业银行累计购买短期融资券2只，金额2.0亿元；固定收益凭证2只，金额1.5亿元；浮动收益凭证1只，金额1.0亿元。截至目前，持有存续融资工具1.0亿元。
·提供短期资金。日均支持公司拆入资金0.6亿元、债券回购资金2.4亿元，支持债券借贷余额22.0亿元，长期保持较高用量，为该业务第一大合作银行。

（三）运用资金
·账户存款。公司总部及分支机构在兴业银行设立多个银行账户，日均存款金额4亿元，其中，在贵阳分行设立7个账户，日均存款合计3亿元。
·短期理财。2025年10月，公司购买兴银理财现金管理类产品1.0亿元；通过兴业"银银平台"购买基金累计14.0亿元，体现了互投互信的合作深度。
·固收业务。公司与兴业银行日均开展债券买卖交易1.7亿元，同时一级买入兴业银行发行的存单、债券等资产0.7亿元，体现良好的固收双边合作关系。
·资管业务。公司与兴业银行开展1项代销产品定制，金额0.9亿元；开展1项产品托管业务，金额0.5亿元。每年带来管理费收入50.0万元。

（四）对接人
·我方对接人。资金运营部 童元珂
·对方对接人。贵阳分行 赵燕、方丽

二、合作建议
·增加授信额度。当前公司的授信额度长期处于接近满量状态，建议适时增加额度，并向债券、短期融资券投资倾斜。适时发起对华创云信授信申请，拓展合作主体。
·推进代销合作。参考与建设银行、浙商银行各60亿元左右的代销合作经验，根据兴业银行客群特色推动定制资管代销业务，为贵行客户提供多样化投资选择。
·开展委外合作。参考与贵州银行（37亿元）、平安银行（20亿元）的委外合作经验，围绕兴业银行或兴银理财需求定制委外产品，并优先将相关资管计划托管在兴业银行。`;

const CLIENT_CHAT_ALIASES: Array<{ pattern: RegExp; name: string }> = [
  { pattern: /上海浦东发展银行|浦发银行|浦发/, name: "浦发银行" },
  { pattern: /兴业银行|兴业/, name: "兴业银行" },
  { pattern: /招商银行|招行/, name: "招商银行" },
  { pattern: /中国建设银行|建设银行|建行/, name: "中国建设银行" },
  { pattern: /中国工商银行|工商银行|工行/, name: "中国工商银行" },
  { pattern: /中国农业银行|农业银行|农行/, name: "中国农业银行" },
  { pattern: /中国银行/, name: "中国银行" },
  { pattern: /宁波银行/, name: "宁波银行" },
  { pattern: /中信银行/, name: "中信银行" },
  { pattern: /光大银行/, name: "光大银行" },
  { pattern: /华夏银行/, name: "华夏银行" },
  { pattern: /交通银行/, name: "交通银行" },
  { pattern: /广州农商行/, name: "广州农商行" },
  { pattern: /兴银理财/, name: "兴银理财" },
];

const resolveClientFromChatInput = (
  input: string,
  clientList: Client[],
): Client | null => {
  const text = input.trim();
  if (!text) return null;

  for (const { pattern, name } of CLIENT_CHAT_ALIASES) {
    if (pattern.test(text)) {
      const found = clientList.find((c) => c.name === name);
      if (found) return found;
    }
  }

  return clientList.find((c) => text.includes(c.name)) || null;
};

export const InstitutionalClientPage: React.FC<{
  onBack: () => void;
  onTaskSelect?: (task: any) => void;
  initialClientName?: string;
  onClearInitialClientName?: () => void;
}> = ({
  onBack,
  onTaskSelect,
  initialClientName,
  onClearInitialClientName,
}) => {
  const [clients, setClients] = useState<Client[]>(
    initialClients.filter((c) => c.industry === "银行"),
  );
  const [pipelines, setPipelines] = useState<PipelineEvent[]>(initialPipelines);

  const [case1DocGenerated, setCase1DocGenerated] = useState(false);
  const [case1Dispatched, setCase1Dispatched] = useState<
    "pending" | "processing" | "done"
  >("pending");
  const [case1ShowFeedback, setCase1ShowFeedback] = useState(false);

  // Interactive Case 2 (信银理财公司债推介) states
  const [case2DocGenerated, setCase2DocGenerated] = useState(false);
  const [case2Dispatched, setCase2Dispatched] = useState<
    "pending" | "processing" | "done"
  >("pending");
  const [case2ShowFeedback, setCase2ShowFeedback] = useState(false);

  // Interactive filters
  const [industryFilter, setIndustryFilter] = useState<
    "All" | "银行" | "保险" | "基金" | "其他"
  >("All");
  const [levelFilter, setLevelFilter] = useState<"All" | "S" | "A" | "B" | "C">(
    "All",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [chatInput, setChatInput] = useState("");
  const clientCardRef = useRef<HTMLDivElement>(null);

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isLoadingCard, setIsLoadingCard] = useState(false);
  const [cardLoadingStep, setCardLoadingStep] = useState(0);
  const [loadingClientName, setLoadingClientName] = useState<string | null>(null);
  const cardLoadingTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [showSpdbReport, setShowSpdbReport] = useState(false);
  const [showCibReport, setShowCibReport] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPipeline, setSelectedPipeline] =
    useState<PipelineEvent | null>(initialPipelines[0]);

  // Biz records modal
  const [bizRecordModalOpen, setBizRecordModalOpen] = useState(false);
  const [selectedBizType, setSelectedBizType] = useState<
    "sales" | "fixed_income" | "asset_management"
  >("sales");

  // Business Section Interactive Single-Select Options (Changed from multi-select)
  const [bizDirection, setBizDirection] = useState<"rongru" | "toufang">(
    "rongru",
  );
  const [selectedRongruOption, setSelectedRongruOption] =
    useState<string>("融资");
  const [selectedToufangOption, setSelectedToufangOption] =
    useState<string>("理财");

  // Modal for displaying all business records when user clicks "查看更多"
  const [isMoreBizRecordsModalOpen, setIsMoreBizRecordsModalOpen] =
    useState(false);
  const [moreBizModalDir, setMoreBizModalDir] = useState<"rongru" | "toufang">(
    "rongru",
  );
  const [moreBizModalCategory, setMoreBizModalCategory] =
    useState<string>("融资");

  const getDynamicBizRecords = (
    clientName: string,
    direction: "rongru" | "toufang",
    activeCategories: string[],
  ) => {
    const clientAbbr = clientName || "机构客户";

    interface BizRecord {
      direction: "rongru" | "toufang";
      category: string;
      date: string;
      type: string;
      name: string;
      amount: string;
      team?: string;
      person?: string;
      balance?: string; // 当前余额
      clientName?: string; // 客户简称 (覆盖值，如：浦银理财)
      entity?: string; // 融资主体
      bond?: string; // 债券简称
      tradeDirection?: string; // 交易方向
      counterparty?: string; // 交易对手
    }

    const baseRecords: BizRecord[] = [
      // 融入 (我求人) - 融资
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "rongru" as const,
              category: "融资",
              date: "2026/06/15",
              type: "公司债券",
              entity: "华创证券",
              name: "华创证券有限责任公司2026年面向专业投资者公开发行公司债券（第一期）",
              amount: "1.00",
              balance: "1.00",
              team: "资金运营部",
              person: "童元珂",
            },
            {
              direction: "rongru" as const,
              category: "融资",
              date: "2025/10/17",
              type: "短期融资券",
              entity: "华创证券",
              name: "华创证券有限责任公司2025年度第一期短期融资券",
              amount: "0.5",
              balance: "0.5",
            },
            {
              direction: "rongru" as const,
              category: "融资",
              date: "2025/11/24",
              type: "短期融资券",
              entity: "华创证券",
              name: "华创证券有限责任公司2025年度第二期短期融资券",
              amount: "0.2",
              balance: "0",
            },
            {
              direction: "rongru" as const,
              category: "融资",
              date: "2026/2/12",
              type: "浮动收益凭证",
              entity: "华创证券",
              name: "华创证券【003】号黄金看涨收益凭证",
              amount: "1.2",
              balance: "1.2",
            },
            {
              direction: "rongru" as const,
              category: "融资",
              date: "2026/3/20",
              type: "浮动收益凭证",
              entity: "华创证券",
              name: "华创证券【004】号黄金看涨收益凭证",
              amount: "1.3",
              balance: "1.3",
            },
          ]
        : (() => {
            const charCodeSum = clientAbbr
              .split("")
              .reduce((sum, char) => sum + char.charCodeAt(0), 0);
            let count = (charCodeSum % 3) + 1;
            if (clientAbbr === "中国工商银行") count = 3;
            const templates = [
              {
                type: "短期融资券",
                baseName:
                  "华创证券有限责任公司2025年度面向「{client}」第一期短期融资券",
              },
              {
                type: "浮动收益凭证",
                baseName:
                  "华创证券【003】号面向「{client}」挂钩黄金看涨投资型收益凭证",
              },
              {
                type: "特别公司债",
                baseName:
                  "华创证券2026年面向非公开发行公司债券(第二期)在「{client}」认购流入",
              },
              {
                type: "短期融资券",
                baseName:
                  "华创证券有限责任公司2026年度面向「{client}」第二期短期融资券",
              },
              {
                type: "浮动收益凭证",
                baseName:
                  "华创证券【005】号面向「{client}」挂钩白银看涨双鑫型收益凭证",
              },
            ];

            let remainingTarget = ((charCodeSum % 31) + 1) / 10;
            if (clientAbbr === "中国工商银行") remainingTarget = 2.8;
            if (clientAbbr === "中山农商行") remainingTarget = 0.8;

            const records = [];
            for (let i = 0; i < count; i++) {
              let amt =
                i === count - 1
                  ? remainingTarget
                  : Math.min(
                      remainingTarget - 0.1,
                      (((charCodeSum + i * 7) % 10) + 1) / 10,
                    );
              if (amt <= 0) amt = 0.1;
              remainingTarget -= amt;
              const tpl = templates[(charCodeSum + i) % templates.length];
              records.push({
                direction: "rongru" as const,
                category: "融资",
                date: `2026/0${(charCodeSum % 6) + 1}/${10 + i}`,
                type: tpl.type,
                name: tpl.baseName.replace("{client}", clientAbbr),
                amount: amt.toFixed(2),
              });
            }
            return records;
          })()),

      // 融入 (我求人) - 固收
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/01/12",
              type: "二级交易",
              name: "2025年记账式附息(二十四期)国债",
              bond: "2025年记账式附息(二十四期)国债",
              tradeDirection: "卖出",
              amount: "2.00",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/04/29",
              type: "二级交易",
              name: "中国工商银行股份有限公司2026年第057期同业存单",
              bond: "中国工商银行股份有限公司2026年第057期同业存单",
              tradeDirection: "卖出",
              amount: "2.96",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/05/29",
              type: "二级交易",
              name: "中国工商银行股份有限公司2026年第087期同业存单",
              bond: "中国工商银行股份有限公司2026年第087期同业存单",
              tradeDirection: "卖出",
              amount: "2.96",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/05/29",
              type: "二级交易",
              name: "中国工商银行股份有限公司2026年第087期同业存单",
              bond: "中国工商银行股份有限公司2026年第087期同业存单",
              tradeDirection: "卖出",
              amount: "2.96",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
          ]
        : [
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/02/09",
              type: "债券分销",
              name: `2025年记账式附息(二十四期)国债在「${clientAbbr}」配售/分销流入`,
              amount: "1.2",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/04/29",
              type: "协议存款",
              name: `「${clientAbbr}」专户协议大额定期流动性存款流入`,
              amount: "1.7",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/05/02",
              type: "专项债分销",
              name: `2026年地方政府专项债(第08期)流入配售分销合作`,
              amount: "0.9",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/05/12",
              type: "质押式融资",
              name: `「${clientAbbr}」大额存单质押式融资回购资金流入`,
              amount: "1.5",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/05/20",
              type: "政策银行债",
              name: `2026年政策性银行债(第03期)分销在「${clientAbbr}」配售流入`,
              amount: "2.1",
            },
            {
              direction: "rongru" as const,
              category: "固收",
              date: "2026/06/02",
              type: "同业存单",
              name: `「${clientAbbr}」专户同业存单(CD)一期认购合作资金流入`,
              amount: "2.5",
            },
          ]),

      // 融入 (我求人) - 资管
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/4/30",
              type: "委外投资",
              name: "华创证券某某1号单一资产管理计划",
              amount: "0.5",
              team: "资管业务一部",
              person: "和敬民",
            },
          ]
        : [
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/05/30",
              type: "产品托管",
              name: `华创证券恒稳丰盈1号-${clientAbbr}单一资产管理专户托管投资`,
              amount: "1.68",
              team: "资管业务一部",
              person: "和敬民",
            },
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/06/01",
              type: "定向资管",
              name: `华创证券创赢精选A款-${clientAbbr}定制单一资管计划`,
              amount: "1.2",
              team: "资管业务一部",
              person: "荣哲",
            },
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/06/03",
              type: "集合计划",
              name: `华创证券汇利3号-${clientAbbr}固收+集合资产管理计划托管`,
              amount: "0.85",
              team: "资管业务二部",
              person: "李伟",
            },
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/06/05",
              type: "单一资管",
              name: `华创证券稳健增利B款-${clientAbbr}单一资管专户交易`,
              amount: "2.3",
              team: "资管基金部",
              person: "张强",
            },
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/06/08",
              type: "专项资管",
              name: `华创证券恒富双季盈-${clientAbbr}专项资产管理业务托管合作`,
              amount: "1.95",
              team: "资管业务一部",
              person: "廖总",
            },
            {
              direction: "rongru" as const,
              category: "资管",
              date: "2026/06/09",
              type: "定向计划",
              name: `华创证券中短债主题-${clientAbbr}定向单一资产管理计划`,
              amount: "3.1",
              team: "资管业务二部",
              person: "曹经理",
            },
          ]),

      // 投放 (人求我) - 理财 (根据截图定制：客户简称、购买日期、购买品种、具体名称、购买金额、当前余额)
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2025/10/17",
              type: "现金管理类理财",
              name: "天添利",
              amount: "0.5",
              balance: "0.5",
              clientName: "浦银理财",
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2025/11/24",
              type: "现金管理类理财",
              name: "天添盈",
              amount: "0.2",
              balance: "0.1",
              clientName: "浦银理财",
            },
          ]
        : [
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/03/15",
              type: "理财直投",
              name: `主动认购「${clientAbbr}」启航系列流动性现金 management 型理财产品`,
              amount: "2.5",
              balance: "2.0",
              clientName: `${clientAbbr}理财`,
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/05/04",
              type: "理财认购",
              name: `追加申购「${clientAbbr}」中短期定制型优质资产大额存单`,
              amount: "1.8",
              balance: "1.5",
              clientName: `${clientAbbr}理财`,
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/05/22",
              type: "定制理财",
              name: `主动认购「${clientAbbr}」睿盈三年定期开放净值型理财产品`,
              amount: "3.2",
              balance: "3.2",
              clientName: `${clientAbbr}理财`,
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/05/29",
              type: "集合理财",
              name: `主动认购「${clientAbbr}」同享日盈固收类理财计划A份额`,
              amount: "1.5",
              balance: "1.2",
              clientName: `${clientAbbr}理财`,
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/06/02",
              type: "日开理财",
              name: `主动申购「${clientAbbr}」天添金按日开放式净值型理财产品`,
              amount: "2.0",
              balance: "1.8",
              clientName: `${clientAbbr}理财`,
            },
            {
              direction: "toufang" as const,
              category: "理财",
              date: "2026/06/05",
              type: "固收理财",
              name: `参与「${clientAbbr}」稳盈成长固收类集合金融理财计划`,
              amount: "2.65",
              balance: "2.4",
              clientName: `${clientAbbr}理财`,
            },
          ]),

      // 投放 (人求我) - 固收
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/02/09",
              type: "二级交易",
              name: "2025年记账式附息(二十四期)国债",
              bond: "2025年记账式附息(二十四期)国债",
              tradeDirection: "买入",
              amount: "1.20",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/04/29",
              type: "二级交易",
              name: "2026年超长期特别国债(二期)",
              bond: "2026年超长期特别国债(二期)",
              tradeDirection: "买入",
              amount: "0.60",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/04/29",
              type: "二级交易",
              name: "2026年超长期特别国债(二期)",
              bond: "2026年超长期特别国债(二期)",
              tradeDirection: "买入",
              amount: "1.70",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/04/29",
              type: "二级交易",
              name: "2026年超长期特别国债(二期)",
              bond: "2026年超长期特别国债(二期)",
              tradeDirection: "买入",
              amount: "0.20",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/05/25",
              type: "二级交易",
              name: "2026年超长期特别国债(二期)",
              bond: "2026年超长期特别国债(二期)",
              tradeDirection: "买入",
              amount: "0.60",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/05/27",
              type: "二级交易",
              name: "2026年记账式附息(八期)国债",
              bond: "2026年记账式附息(八期)国债",
              tradeDirection: "买入",
              amount: "1.00",
              team: "固定收益部",
              person: "邱杰",
              counterparty: "浦发银行",
            },
          ]
        : [
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/04/12",
              type: "二级交易",
              name: `承销合作商「${clientAbbr}」发售地方政府专项债二级市场买入`,
              amount: "3.0",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/05/20",
              type: "质押式回购",
              name: `华创证券面向「${clientAbbr}」进行的超短期质押式逆回购资金融出`,
              amount: "4.5",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/05/25",
              type: "同业拆借",
              name: `参与「${clientAbbr}」同业借款与超短期同业拆放融出资金融资`,
              amount: "3.5",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/05/28",
              type: "二级买入",
              name: `通过中债中介认购「${clientAbbr}」金融债二级市场过券交易`,
              amount: "2.2",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/06/01",
              type: "返售业务",
              name: `与「${clientAbbr}」进行的政策性金融债协议买入返售业务`,
              amount: "5.0",
            },
            {
              direction: "toufang" as const,
              category: "固收",
              date: "2026/06/06",
              type: "存单认购",
              name: `与「${clientAbbr}」进行的同业存单(CD)二级市场竞价认购`,
              amount: "1.8",
            },
          ]),

      // 投放 (人求我) - 资管
      ...(clientAbbr === "浦发银行"
        ? [
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/5/30",
              type: "产品托管",
              name: "华创证券恒稳丰盈1号单一资产管理计划",
              amount: "1.68",
              team: "资管业务一部",
              person: "和敬民、荣哲",
            },
          ]
        : [
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/04/25",
              type: "资管代销",
              name: `委托「${clientAbbr}」下辖营业网点代理推介代销专项集合资管包`,
              amount: "2.8",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/05/18",
              type: "专户托管",
              name: `资金精准投放至「${clientAbbr}」托管定制专户证券投资资产`,
              amount: "3.6",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/05/26",
              type: "渠道代销",
              name: `委托「${clientAbbr}」财富管理中心分销我司中高风险权益类集合计划`,
              amount: "1.4",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/5/30",
              type: "产品托管",
              name: `投放至「${clientAbbr}」托管计划开展资管直配`,
              amount: "1.7",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/05/31",
              type: "资管信托",
              name: `投放至「${clientAbbr}」信托托管计划进行固收底层证券直投`,
              amount: "4.2",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/06/04",
              type: "集合专户",
              name: `委托「${clientAbbr}」专户代理其高净值客户定制的一一对多集合专户`,
              amount: "2.1",
            },
            {
              direction: "toufang" as const,
              category: "资管",
              date: "2026/06/08",
              type: "资管申购",
              name: `申购/认购「${clientAbbr}」发行的单一通道固收型券商资管专户`,
              amount: "3.5",
            },
          ]),
    ];
    return baseRecords.filter(
      (item) =>
        item.direction === direction &&
        activeCategories.includes(item.category),
    );
  };

  const handleGenerateSpdbReport = () => {
    setIsDownloadingReport(true);
    setActionDoneMsg("正在调用智能大模型起草《浦发银行合作报告》...");

    setTimeout(() => {
      setShowSpdbReport(true);
      setActionDoneMsg("《浦发银行合作报告》已成功生成，已装载在线预览卡片！");
      setIsDownloadingReport(false);
      setTimeout(() => setActionDoneMsg(null), 3500);
    }, 600);
  };

  const downloadReportPdf = (fileName: string) => downloadFile(fileName);

  const handleDownloadReport = async (
    fileName: string,
    reportTitle: string,
  ) => {
    try {
      await downloadReportPdf(fileName);
      setActionDoneMsg(`《${reportTitle}》已成功启动下载！`);
      setTimeout(() => setActionDoneMsg(null), 3000);
    } catch (err) {
      console.error("Download failed:", err);
      setActionDoneMsg("报告下载失败，请重试");
      setTimeout(() => setActionDoneMsg(null), 3000);
    }
  };

  const handleDownloadSpdbReport = () =>
    handleDownloadReport(REPORT_PDF_FILES.spdb, "浦发银行合作报告");

  const handleGenerateCibReport = () => {
    setIsDownloadingReport(true);
    setActionDoneMsg("正在调用智能大模型起草《兴业银行合作报告》...");

    setTimeout(() => {
      setShowCibReport(true);
      setActionDoneMsg("《兴业银行合作报告》已成功生成，已装载在线预览卡片！");
      setIsDownloadingReport(false);
      setTimeout(() => setActionDoneMsg(null), 3500);
    }, 600);
  };

  const handleDownloadCibReport = () =>
    handleDownloadReport(REPORT_PDF_FILES.cib, "兴业银行合作报告");

  const getSalesData = (clientName: string) => {
    if (clientName === "浦发银行") {
      return [
        {
          date: "2026/06/15",
          type: "公司债券",
          name: "华创证券有限责任公司2026年面向专业投资者公开发行公司债券（第一期）",
          amount: "1.00",
          balance: "1.00",
        },
        {
          date: "2025/10/17",
          type: "短期融资券",
          name: "华创证券有限责任公司2025年度第一期短期融资券",
          amount: "0.5",
          balance: "0.5",
        },
        {
          date: "2025/11/24",
          type: "短期融资券",
          name: "华创证券有限责任公司2025年度第二期短期融资券",
          amount: "0.2",
          balance: "0",
        },
        {
          date: "2026/2/12",
          type: "浮动收益凭证",
          name: "华创证券【003】号黄金看涨收益凭证",
          amount: "1.2",
          balance: "1.2",
        },
        {
          date: "2026/3/20",
          type: "浮动收益凭证",
          name: "华创证券【004】号黄金看涨收益凭证",
          amount: "1.3",
          balance: "1.3",
        },
      ];
    }

    return [
      {
        date: "2025/08/15",
        type: "短期融资券",
        name: "华创证券有限责任公司2025年度第一期短期融资券",
        amount: "1.0",
        balance: "1.0",
      },
      {
        date: "2025/09/20",
        type: "浮动收益凭证",
        name: "华创证券【005】号黄金看涨收益凭证",
        amount: "0.8",
        balance: "0",
      },
      {
        date: "2026/01/10",
        type: "公司债",
        name: "华创证券2026年面向专业机构投资者公开发行公司债券(第一期)",
        amount: "2.5",
        balance: "2.5",
      },
    ];
  };

  const getFixedIncomeData = (clientName: string) => {
    if (clientName === "浦发银行") {
      return [
        {
          date: "2026-02-09",
          bond: "2025年记账式附息(二十四期)国债",
          direction: "买入",
          amount: "1.20",
          team: "固定收益部",
          person: "邱杰",
        },
        {
          date: "2026-04-29",
          bond: "2026年超长期特别国债(二期)",
          direction: "买入",
          amount: "0.60",
          team: "固定收益部",
          person: "邱杰",
        },
        {
          date: "2026-04-29",
          bond: "2026年超长期特别国债(二期)",
          direction: "买入",
          amount: "1.70",
          team: "固定收益部",
          person: "邱杰",
        },
        {
          date: "2026-04-29",
          bond: "2026年超长期特别国债(二期)",
          direction: "买入",
          amount: "0.20",
          team: "固定收益部",
          person: "邱杰",
        },
        {
          date: "2026-05-25",
          bond: "2026年超长期特别国债(二期)",
          direction: "买入",
          amount: "0.60",
          team: "固定收益部",
          person: "邱杰",
        },
        {
          date: "2026-05-27",
          bond: "2026年记账式附息(八期)国债",
          direction: "买入",
          amount: "1.00",
          team: "固定收益部",
          person: "邱杰",
        },
      ];
    }

    return [
      {
        date: "2026-01-15",
        bond: "2025年记账式附息(十期)国债",
        direction: "买入",
        amount: "0.85",
        team: "固定收益部",
        person: "李磊",
      },
      {
        date: "2026-03-12",
        bond: "2026年记账式附息(三期)国债",
        direction: "卖出",
        amount: "0.42",
        team: "固定收益部",
        person: "李磊",
      },
      {
        date: "2026-04-05",
        bond: "2026年超长期特别国债(一期)",
        direction: "买入",
        amount: "1.51",
        team: "固定收益部",
        person: "王强",
      },
      {
        date: "2026-05-18",
        bond: "21附息国债16",
        direction: "买入",
        amount: "0.35",
        team: "固定收益部",
        person: "李磊",
      },
    ];
  };

  const getAssetManagementData = (clientName: string) => {
    if (clientName === "浦发银行") {
      return [
        {
          type: "委外投资、产品托管",
          date: "2026/5/30",
          name: "华创证券恒稳丰盈1号单一资产管理计划",
          amount: "1.68",
          team: "资管业务一部",
          person: "和敬民、荣哲",
        },
      ];
    }

    return [
      {
        type: "产品代销",
        date: "2024-03-05",
        name: "华创安享90天持有期混合型",
        amount: "1.5",
        team: "资管部",
        person: "赵刚",
      },
      {
        type: "资产托管",
        date: "2024-06-15",
        name: "稳健类债券型理财托管项目",
        amount: "4.0",
        team: "托管部",
        person: "韩梅",
      },
      {
        type: "委外资金直投",
        date: "2023-08-22",
        name: "委外FOF资产管理计划",
        amount: "3.5",
        team: "资管部",
        person: "赵刚",
      },
      {
        type: "产品代销",
        date: "2025-01-10",
        name: "华创优势精选股票型基金",
        amount: "0.8",
        team: "资管部",
        person: "孙雷",
      },
    ];
  };

  // Quick status / feedback notification
  const [actionDoneMsg, setActionDoneMsg] = useState<string | null>(null);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);

  // Scheme generation model states
  const [isSchemeModalOpen, setIsSchemeModalOpen] = useState(false);
  const [isGeneratingScheme, setIsGeneratingScheme] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [activeSchemeTab, setActiveSchemeTab] = useState<number>(0);

  const handleGenerateSchemeClick = () => {
    setIsGeneratingScheme(true);
    setGenerationStep(0);
    // Sequence states step-by-step
    setTimeout(() => {
      setGenerationStep(1);
    }, 800);
    setTimeout(() => {
      setGenerationStep(2);
    }, 1600);
    setTimeout(() => {
      setGenerationStep(3);
    }, 2450);
    setTimeout(() => {
      setIsGeneratingScheme(false);
      if (selectedClient?.name) {
        setGeneratedSchemes((prev) => ({
          ...prev,
          [selectedClient.name]: {
            history: [
              {
                id: "new_gen",
                title: "宁波银行合作方案 (系统自动生成)",
                desc: "综合资金需求、额度情况自动生成的拜访报告",
                score: 89,
                date: "刚刚",
                dimensions: [
                  { subject: "互信合作", A: 90, fullMark: 100 },
                  { subject: "授信可用", A: 45, fullMark: 100 },
                  { subject: "需求匹配", A: 85, fullMark: 100 },
                ],
              },
            ],
          },
        }));
      }
    }, 3500);
  };

  // Custom generated schemes history for each client
  const [generatedSchemes, setGeneratedSchemes] = useState<
    Record<
      string,
      {
        history: Array<{
          id: string;
          title: string;
          desc: string;
          score: number;
          date: string;
          dimensions: any[];
        }>;
      }
    >
  >({
    上海浦东发展银行: {
      history: [
        {
          id: "init-1",
          title: "上海浦东发展银行合作报告",
          desc: "基于大语言模型深度分析历史合作数据，全自动生成本期专属合作报告，涵盖核心多维业务发展、资产资金及后续工作建议。",
          score: 97.4,
          date: "系统预设报告",
          dimensions: [
            {
              name: "合作情况",
              weight: "60%",
              score: 95,
              evaluation: "稳定",
              detail:
                "全面盘点授信额度、提供资金金额、提供资产金额、收入贡献及我方/对方对接人信息。",
            },
            {
              name: "工作建议",
              weight: "40%",
              score: 98,
              evaluation: "优质",
              detail:
                "大模型根据合作情况数据动态推理生成，涵盖额度申请、业务拓展、代销及托管合作等深度战略建议。",
            },
          ],
        },
      ],
    },
    浦发银行: {
      history: [
        {
          id: "init-1",
          title: "浦发银行合作报告",
          desc: "基于大语言模型深度分析历史合作数据，全自动生成本期专属合作报告，涵盖核心多维业务发展、资产资金及后续工作建议。",
          score: 97.4,
          date: "系统预设报告",
          dimensions: [
            {
              name: "合作情况",
              weight: "60%",
              score: 95,
              evaluation: "稳定",
              detail:
                "全面盘点授信额度、提供资金金额、提供资产金额、收入贡献及我方/对方对接人信息。",
            },
            {
              name: "工作建议",
              weight: "40%",
              score: 98,
              evaluation: "优质",
              detail:
                "大模型根据合作情况数据动态推理生成，涵盖额度申请、业务拓展、代销及托管合作等深度战略建议。",
            },
          ],
        },
      ],
    },
  });

  const [showBatchModal, setShowBatchModal] = useState(true);

  const handleOpenSchemeModal = () => {
    setIsSchemeModalOpen(true);
  };

  const runSchemeCalculation = (clientName: string) => {
    setIsSchemeModalOpen(true);
    setIsGeneratingScheme(true);
    setGenerationStep(0);

    setTimeout(() => setGenerationStep(1), 600);
    setTimeout(() => setGenerationStep(2), 1200);
    setTimeout(() => setGenerationStep(3), 1800);
    setTimeout(() => setGenerationStep(4), 2400);
    setTimeout(() => {
      setIsGeneratingScheme(false);

      const newScheme = {
        id: Date.now().toString(),
        title: `${clientName}合作报告`,
        desc: `基于大语言模型深度分析「${clientName}」的历史合作数据，全自动生成本期专属合作报告，涵盖核心多维业务发展、资产资金及后续工作建议。`,
        score: 98.2,
        date: new Intl.DateTimeFormat("zh-CN", {
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
        dimensions: [
          {
            name: "合作情况",
            weight: "60%",
            score: 95,
            evaluation: "稳定",
            detail:
              "全面盘点授信额度、提供资金金额、提供资产金额、收入贡献及我方/对方对接人信息。",
          },
          {
            name: "工作建议",
            weight: "40%",
            score: 98,
            evaluation: "优质",
            detail:
              "大模型根据合作情况数据动态推理生成，涵盖额度申请、业务拓展、代销及托管合作等深度战略建议。",
          },
        ],
      };

      setGeneratedSchemes((prev) => {
        const clientHistory = prev[clientName]?.history || [];
        return {
          ...prev,
          [clientName]: {
            ...prev[clientName],
            history: [newScheme, ...clientHistory],
          },
        };
      });

      setActionDoneMsg(`【报告生成模型】已成功生成新的合作报告！`);
      setTimeout(() => setActionDoneMsg(null), 3500);
    }, 2800);
  };

  const handleApplyScheme = (clientName: string) => {
    setCase1DocGenerated(true);
    setIsSchemeModalOpen(false);
  };

  // Classification/Grading model states
  const [isModelModalOpen, setIsModelModalOpen] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationStep, setCalculationStep] = useState(0);
  const [justViewMetrics, setJustViewMetrics] = useState(false);
  const [activeIndicatorTab, setActiveIndicatorTab] = useState<number>(0);
  const [modelTab, setModelTab] = useState<
    "国有大行" | "股份制银行" | "城农商行"
  >("国有大行");
  const [isViewingAllModels, setIsViewingAllModels] = useState(false);

  const getClientModelTab = (
    clientName: string,
  ): "国有大行" | "股份制银行" | "城农商行" => {
    if (
      [
        "中国工商银行",
        "中国建设银行",
        "中国农业银行",
        "中国银行",
        "交通银行",
        "邮政储蓄银行",
        "邮储银行",
      ].includes(clientName)
    )
      return "国有大行";
    if (
      [
        "招商银行",
        "浦发银行",
        "中信银行",
        "光大银行",
        "华夏银行",
        "民生银行",
        "广发银行",
        "兴业银行",
        "平安银行",
        "恒丰银行",
        "浙商银行",
        "渤海银行",
      ].includes(clientName)
    )
      return "股份制银行";
    return "城农商行";
  };

  const getIndicatorScore = (clientName: string, indicatorTitle: string) => {
    if (clientName === "宁波银行") {
      if (indicatorTitle === "业务金额") return { score: 87, grade: "良好" };
      if (indicatorTitle === "收入贡献") return { score: 81, grade: "一般" };
      if (indicatorTitle === "理财子情况") return { score: 92, grade: "优秀" };
      if (indicatorTitle === "客户同业资产")
        return { score: 86, grade: "良好" };
      if (indicatorTitle === "地理位置") return { score: 88, grade: "良好" };
    }

    let hash = 0;
    const str = clientName + indicatorTitle;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    let score;
    if (
      ["中国工商银行", "中国建设银行", "招商银行", "浦发银行"].includes(
        clientName,
      )
    ) {
      score = 91 + Math.abs(hash % 4);
    } else {
      score = 75 + Math.abs(hash % 25);
    }

    let grade = "良好";
    if (score >= 95) grade = "极优";
    else if (score >= 90) grade = "优秀";
    else if (score >= 85) grade = "良好";
    else grade = "一般";

    return { score, grade };
  };

  const getAnalysisText = (clientName: string) => {
    switch (clientName) {
      case "中国工商银行":
        return (
          <>
            授信总额与代销规模行业领先，系统重要性极高。建议评定为{" "}
            <strong>S 战略核心伙伴级</strong>。
          </>
        );
      case "中国建设银行":
        return (
          <>
            承销与投顾合作体量强劲，业务成长性极佳。建议评定为{" "}
            <strong>S 战略核心伙伴级</strong>。
          </>
        );
      case "招商银行":
        return (
          <>
            理财代销卓越，提供高质量协同资源，具顶流生态价值。建议评定为{" "}
            <strong>S 战略核心伙伴级</strong>。
          </>
        );
      case "浦发银行":
        return (
          <>
            高层互访频繁，具备承接自营券包极大潜力，合作意愿积极。建议升级为{" "}
            <strong>S 战略核心伙伴级</strong>。
          </>
        );
      case "宁波银行":
        return (
          <>
            宁波银行理财子规模及利润连续提升，同业资产持续扩容，建议上调为【 A
            】级。
          </>
        );
      default:
        return (
          <>
            各项业务指标良好，交互活跃度稳中有进。建议评定为{" "}
            <strong>S 战略核心伙伴级</strong>。
          </>
        );
    }
  };

  const modelConfigurations = {
    国有大行: [
      {
        title: "授信额度",
        desc: "授信总额度、可用额度、用信结构",
        weight: "40%",
      },
      {
        title: "提供资金金额",
        desc: "支持公司债、短融、回购等融资规模",
        weight: "35%",
      },
      {
        title: "理财子情况",
        desc: "理财子管理规模、委外规模、产品认购规模",
        weight: "25%",
      },
    ],
    股份制银行: [
      {
        title: "授信额度",
        desc: "授信总额度、可用额度、用信结构",
        weight: "30%",
      },
      {
        title: "业务金额",
        desc: "包括支持债券、支持短融、代销产品、定制资管、债券承销等规模",
        weight: "30%",
      },
      {
        title: "收入贡献",
        desc: "研究佣金、承销费、投顾费、交易佣金",
        weight: "20%",
      },
      {
        title: "理财子情况",
        desc: "理财子管理规模、委外规模、产品认购规模",
        weight: "20%",
      },
    ],
    城农商行: [
      {
        title: "业务金额",
        desc: "支持债券、支持短融、代销产品、定制资管、债券承销、投顾等规模",
        weight: "20%",
      },
      { title: "收入贡献", desc: "管理费、承销费、投顾费", weight: "20%" },
      {
        title: "理财子情况",
        desc: "业务金额、收入贡献、自身管理规模",
        weight: "20%",
      },
      {
        title: "客户同业资产",
        desc: "银行用于同业配置的资产规模",
        weight: "20%",
      },
      {
        title: "地理位置",
        desc: "所在省份及城市、重点服务产业",
        weight: "20%",
      },
    ],
  };

  // Custom checked classification/grading level records
  const [updatedLevels, setUpdatedLevels] = useState<
    Record<
      string,
      { level: "S" | "A" | "B" | "C"; score: number; date: string }
    >
  >({});

  const runCalculation = () => {
    setIsCalculating(true);
    setCalculationStep(0);

    // Sequence states step-by-step
    setTimeout(() => {
      setCalculationStep(1);
    }, 800);
    setTimeout(() => {
      setCalculationStep(2);
    }, 1600);
    setTimeout(() => {
      setCalculationStep(3);
    }, 2450);
    setTimeout(() => {
      setCalculationStep(4);
    }, 3200);
    setTimeout(() => {
      setIsCalculating(false);
    }, 3800);
  };

  const clearCardLoadingTimers = () => {
    cardLoadingTimersRef.current.forEach(clearTimeout);
    cardLoadingTimersRef.current = [];
  };

  const loadClientCard = (client: Client, scrollToCard = false) => {
    clearCardLoadingTimers();
    setShowSpdbReport(false);
    setShowCibReport(false);
    setShowPreviewModal(false);
    setSelectedClient(null);
    setLoadingClientName(client.name);
    setIsLoadingCard(true);
    setCardLoadingStep(0);

    const schedule = (fn: () => void, ms: number) => {
      cardLoadingTimersRef.current.push(setTimeout(fn, ms));
    };

    schedule(() => setCardLoadingStep(1), 700);
    schedule(() => setCardLoadingStep(2), 1400);
    schedule(() => setCardLoadingStep(3), 2100);
    schedule(() => {
      setSelectedClient(client);
      setIsLoadingCard(false);
      setLoadingClientName(null);
      if (scrollToCard) {
        window.requestAnimationFrame(() => {
          clientCardRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    }, 2800);
  };

  useEffect(() => () => clearCardLoadingTimers(), []);

  useEffect(() => {
    // Only on initial mount, if no initial client is provided via props, default to selecting "兴业银行"
    if (!initialClientName) {
      const defaultClient = clients.find((c) => c.name === "兴业银行") || clients[0] || null;
      if (defaultClient) loadClientCard(defaultClient);
    }
  }, []); // Empty dependency array means this runs exactly once on mount

  useEffect(() => {
    if (initialClientName) {
      const found = clients.find((c) => c.name === initialClientName);
      if (found) {
        loadClientCard(found);
        setJustViewMetrics(false);
        setIsViewingAllModels(false);
        setModelTab(getClientModelTab(found.name));
        setIsModelModalOpen(true);
        runCalculation();

        if (onClearInitialClientName) {
          onClearInitialClientName();
        }
      }
    }
  }, [initialClientName, clients, onClearInitialClientName]);

  const handleConfirmRating = (clientName: string, silent?: boolean) => {
    const targetLevel = clientName === "宁波银行" ? "A" : "S";
    const levelScore = clientName === "宁波银行" ? 88.5 : 94.6;

    setUpdatedLevels((prev) => ({
      ...prev,
      [clientName]: {
        level: targetLevel,
        score: levelScore,
        date: "刚刚",
      },
    }));

    setClients((prev) =>
      prev.map((c) => {
        if (c.name === clientName) {
          return {
            ...c,
            level: targetLevel,
            servicePerson:
              clientName === "宁波银行" ? "部门负责人" : c.servicePerson,
          };
        }
        return c;
      }),
    );

    setSelectedClient((prev) => {
      if (clientName === "宁波银行") {
        const pufa = clients.find((c) => c.name === "浦发银行");
        if (pufa) return pufa;
      }
      if (prev && prev.name === clientName) {
        return {
          ...prev,
          level: targetLevel,
          servicePerson:
            clientName === "宁波银行" ? "部门负责人" : prev.servicePerson,
        };
      }
      return prev;
    });

    if (!silent) {
      setActionDoneMsg(
        `【机构客户模型】已成功自动调整 ${clientName} 统一分级为【${targetLevel}级】`,
      );
      setTimeout(() => {
        setActionDoneMsg(null);
      }, 4500);
    }

    if (clientName === "宁波银行") {
      setTimeout(() => {
        setGeneratedSchemes((prev) => ({
          ...prev,
          ["宁波银行"]: {
            history: [
              {
                id: "new_gen",
                title: "宁波银行合作方案 (系统自动生成)",
                desc: "综合资金需求、额度情况自动生成的拜访报告",
                score: 89,
                date: "刚刚",
                dimensions: [
                  { subject: "互信合作", A: 90, fullMark: 100 },
                  { subject: "授信可用", A: 45, fullMark: 100 },
                  { subject: "需求匹配", A: 85, fullMark: 100 },
                ],
              },
            ],
          },
        }));
      }, 500);
    }

    setIsModelModalOpen(false);
  };

  // Filters logic
  const filteredClients = clients
    .filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.subIndustry.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry =
        industryFilter === "All" || c.industry === industryFilter;
      const matchesLevel = levelFilter === "All" || c.level === levelFilter;
      return matchesSearch && matchesIndustry && matchesLevel;
    })
    .sort((a, b) => {
      if (a.name === "浦发银行") return -1;
      if (b.name === "浦发银行") return 1;

      const sumA = getDynamicBizRecords(a.name, "rongru", ["融资"]).reduce(
        (sum, item) => sum + parseFloat(item.amount),
        0,
      );
      const sumB = getDynamicBizRecords(b.name, "rongru", ["融资"]).reduce(
        (sum, item) => sum + parseFloat(item.amount),
        0,
      );

      if (sumB !== sumA) return sumB - sumA;

      const levelOrder: Record<string, number> = { S: 4, A: 3, B: 2, C: 1 };
      const levelA = levelOrder[a.level] || 0;
      const levelB = levelOrder[b.level] || 0;
      return levelB - levelA;
    });

  useEffect(() => {
    setShowSpdbReport(false);
    setShowPreviewModal(false);
  }, [selectedClient]);

  const handleChatSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = chatInput.trim();
    if (!text) return;

    const resolvedClient = resolveClientFromChatInput(text, clients);
    setChatInput("");

    if (resolvedClient) {
      loadClientCard(resolvedClient, true);
    }
  };

  const handleExecuteAction = (actionTitle: string, clientName: string) => {
    setActionDoneMsg(
      `【服务协调指令】已签发表决文件《${actionTitle}》，最高响应等级保障大客户【${clientName}】的需求，协同专班已被激活！`,
    );
    setTimeout(() => {
      setActionDoneMsg(null);
    }, 4500);

    // Dynamic state update to delight the executive
    if (selectedClient && selectedClient.name === clientName) {
      setClients((prev) =>
        prev.map((c) => {
          if (c.name === clientName)
            return { ...c, status: "正常", alertMsg: undefined };
          return c;
        }),
      );
      setSelectedClient((prev) =>
        prev ? { ...prev, status: "正常", alertMsg: undefined } : null,
      );
    }

    setPipelines((prev) =>
      prev.map((p) => {
        if (p.clientName === clientName && p.status !== "completed") {
          return { ...p, status: "completed" };
        }
        return p;
      }),
    );
    if (selectedPipeline && selectedPipeline.clientName === clientName) {
      setSelectedPipeline((prev) =>
        prev ? { ...prev, status: "completed" } : null,
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col flex-1 min-h-0 h-full overflow-hidden bg-[#FDFBF7] text-gray-800 font-sans"
    >
      {/* Toast Notification (Removed as requested) */}

      {/* Scheme Generation Modal */}
      <AnimatePresence>
        {isSchemeModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-950/30 backdrop-blur-sm"
              onClick={() => setIsSchemeModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full h-full rounded-none overflow-hidden flex flex-col relative shadow-2xl z-10 border border-amber-100/50"
            >
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-[#FAF8F5]/50">
                <div className="flex items-center gap-4">
                  <Sparkles className="w-5 h-5 text-[#8B7355]" />
                  <h3 className="font-black text-lg text-gray-900">
                    {isGeneratingScheme
                      ? "正在调用报告生成模型"
                      : "「合作报告」"}
                  </h3>
                </div>
                <button
                  onClick={() => setIsSchemeModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-4 flex-1 overflow-y-auto scrollbar-hide">
                {isGeneratingScheme ? (
                  <div className="flex flex-col items-center justify-center py-4 space-y-6">
                    <div className="relative w-20 h-20">
                      <div className="absolute inset-0 rounded-full border-4 border-gray-100 border-t-[#8B7355] animate-spin"></div>
                    </div>
                    <div className="space-y-2 text-center">
                      <p className="font-black text-gray-700 animate-pulse">
                        {generationStep === 0
                          ? "正在接入大语言模型提取合作情况..."
                          : generationStep === 1
                            ? "正在解析业务特征（额度、资金、资产、收入等）..."
                            : generationStep === 2
                              ? "大模型正在根据合作情况推理评估并生成工作建议..."
                              : "正在排版并生成最终《合作报告》方案..."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {generatedSchemes[selectedClient?.name || ""]?.history[0]
                      ? (() => {
                          const isSpdb =
                            selectedClient?.name === "浦发银行" ||
                            selectedClient?.name === "上海浦东发展银行" ||
                            selectedClient?.name?.includes("浦发");
                          const isCib = selectedClient?.name === "兴业银行";
                          return isSpdb ? (
                            <div className="bg-white px-4 py-4 rounded-2xl border border-gray-100 shadow-sm space-y-10 relative">
                              <div className="text-center space-y-3 relative z-10 mb-12">
                                <h1 className="text-3xl text-[34px] font-black text-gray-900 tracking-tight">
                                  浦发银行合作报告
                                </h1>
                                <p className="text-[15px] font-bold text-gray-500 tracking-widest uppercase">
                                  华创证券 × 浦发银行
                                </p>
                              </div>

                              {/* Section 1: 一、 合作情况 */}
                              <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b-2 border-blue-200 pb-3">
                                  <div className="w-8 h-8 rounded-lg bg-[#2563eb] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                    一
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900 tracking-tight">
                                    合作情况
                                  </h2>
                                </div>

                                <div className="space-y-8">
                                  {/* 授信额度 */}
                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      授信额度
                                    </span>
                                    <p className="text-[15px] text-[16px] text-[#475569] leading-relaxed text-justify font-normal font-sans">
                                      截至目前，华创证券获得银行授信总额718.0亿元，授信银行110家，可用额度578.3亿元。其中，与浦发银行及浦银理财的授信额度共计
                                      <strong className="font-bold text-gray-900">
                                        44亿元
                                      </strong>
                                      ，已使用7.5亿元，额度使用率为
                                      <strong className="text-red-500 font-bold">
                                        17%
                                      </strong>
                                      ，仍有较大可用空间。
                                    </p>
                                  </div>

                                  {/* 融入资金 */}
                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      融入资金
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            购买债券
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            浦发银行累计购买公司发行债券1只，金额1.0亿元。具体为26华创01公司债券1.0亿元，通过浦发银行自营落地。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            购买融资工具
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            浦发银行累计购买短期融资券3只，金额共计2.1亿元；固定收益凭证2只，金额1.0亿元；浮动收益凭证4只，金额共计3.3亿元。截至目前，持有存续其他工具3.9亿元。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            提供短期资金
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            浦发银行及浦银理财日均支持公司拆入资金0.9亿元、债券回购资金0.5亿元，支持债券借贷余额1.8亿元，为自营业务提供充足的短期流动性支持。
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 运用资金 */}
                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      运用资金
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            短期理财
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司通过浦发银行网银渠道购买货币基金共计12.3亿元，覆盖易方达货币B（10亿元）、长安货币B（1.2亿元）、德邦德利货币B（0.5亿元）等多只产品，体现了双方在代销渠道和资金管理方面的密切合作。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            固收业务
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司与浦发银行日均开展债券买卖交易1.0亿元，同时一级买入浦发银行发行的存单、债券等资产0.5亿元，体现良好的固收双边合作关系。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            资管业务
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司与浦发银行开展1项委外投资，金额0.5亿元；开展1项产品托管业务，金额1.7亿元。
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 对接人 */}
                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      对接人
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            我方对接人
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] font-medium">
                                            资金运营部 张绍兴
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4 hover:border-blue-100 transition-all">
                                        <span className="text-[#2563eb] font-bold mt-0.5">
                                          ▸
                                        </span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">
                                            对方对接人
                                          </h4>
                                          <p className="text-[14px] text-[#64748b] font-medium">
                                            张寒冰
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Section 2: 二、 业务合作方向 */}
                              <div className="space-y-8 pt-6">
                                <div className="flex items-center gap-4 border-b-2 border-blue-200 pb-3">
                                  <div className="w-8 h-8 rounded-lg bg-[#2563eb] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                    二
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900 tracking-tight">
                                    业务合作方向
                                  </h2>
                                </div>

                                <div className="space-y-3.5">
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9] flex gap-4 hover:bg-slate-50 transition-all">
                                    <div className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0 font-bold text-[14px]">
                                      高
                                    </div>
                                    <div>
                                      <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">
                                        增加授信使用
                                      </h4>
                                      <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                        当前浦发银行对华创证券可用授信36.5亿元，使用率仅17%，授信空间充裕。建议加大在短期融资券、浮动收益凭证等品种上的投资力度，提升授信使用效率，发挥存量授信价值。
                                      </p>
                                    </div>
                                  </div>

                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9] flex gap-4 hover:bg-slate-50 transition-all">
                                    <div className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0 font-bold text-[14px]">
                                      中
                                    </div>
                                    <div>
                                      <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">
                                        加深代销合作
                                      </h4>
                                      <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                        基于与建行、浙商60亿元级代销合作经验，为浦发银行客群定制资管代销产品；同步启动华创财富端代销浦发集团产品的合作，发挥客群互补优势。
                                      </p>
                                    </div>
                                  </div>

                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9] flex gap-4 hover:bg-slate-50 transition-all">
                                    <div className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0 font-bold text-[14px]">
                                      中
                                    </div>
                                    <div>
                                      <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">
                                        拓展债券购买
                                      </h4>
                                      <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                        浦发银行目前仅投资1次华创证券发行的公司债券。建议以此为契机，加强双方在债券一级市场的沟通对接，推动浦发银行参与公司债、次级债等品种的投资，拓展合作领域范围。
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="pt-10 text-center border-t border-gray-100">
                                <span className="text-[#94a3b8] text-[14px] font-medium">
                                  华创证券 · 2026年6月
                                </span>
                              </div>
                            </div>
                          ) : isCib ? (
                            <div className="bg-white px-4 py-4 rounded-2xl border border-gray-100 shadow-sm space-y-10 relative">
                              <div className="text-center space-y-3 relative z-10 mb-12">
                                <h1 className="text-3xl text-[34px] font-black text-gray-900 tracking-tight">
                                  兴业银行合作报告
                                </h1>
                                <p className="text-[15px] font-bold text-gray-500 tracking-widest uppercase">
                                  华创证券 × 兴业银行
                                </p>
                              </div>

                              <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b-2 border-blue-200 pb-3">
                                  <div className="w-8 h-8 rounded-lg bg-[#2563eb] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                    一
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900 tracking-tight">
                                    合作情况
                                  </h2>
                                </div>

                                <p className="text-[15px] text-[#475569] leading-relaxed font-medium">
                                  兴业银行为A级机构客户，主要业务涵盖购买债券、购买融资工具、固收业务等。
                                </p>

                                <div className="space-y-8">
                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      （一）授信额度
                                    </span>
                                    <p className="text-[15px] text-[16px] text-[#475569] leading-relaxed text-justify font-normal font-sans">
                                      与兴业银行及兴银理财授信额度合计
                                      <strong className="font-bold text-gray-900">35亿元</strong>
                                      ，已使用
                                      <strong className="font-bold text-gray-900">28亿元</strong>
                                      ，额度使用率达到
                                      <strong className="text-red-500 font-bold">80%</strong>
                                      ，已用额度长期处于接近满量状态。
                                    </p>
                                  </div>

                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      （二）融入资金
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">购买债券</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            兴业银行累计购买公司债券3只，金额3.0亿元；次级债券1只，金额0.5亿元，均主要通过兴银理财落地。截至目前，持有存续债券2.0亿元。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">购买融资工具</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            兴业银行累计购买短期融资券2只，金额2.0亿元；固定收益凭证2只，金额1.5亿元；浮动收益凭证1只，金额1.0亿元。截至目前，持有存续融资工具1.0亿元。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">提供短期资金</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            日均支持公司拆入资金0.6亿元、债券回购资金2.4亿元，支持债券借贷余额22.0亿元，长期保持较高用量，为该业务第一大合作银行。
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      （三）运用资金
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">账户存款</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司总部及分支机构在兴业银行设立多个银行账户，日均存款金额4亿元，其中，在贵阳分行设立7个账户，日均存款合计3亿元。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">短期理财</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            2025年10月，公司购买兴银理财现金管理类产品1.0亿元；通过兴业"银银平台"购买基金累计14.0亿元，体现了互投互信的合作深度。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">固收业务</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司与兴业银行日均开展债券买卖交易1.7亿元，同时一级买入兴业银行发行的存单、债券等资产0.7亿元，体现良好的固收双边合作关系。
                                          </p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">资管业务</h4>
                                          <p className="text-[14px] text-[#64748b] leading-relaxed font-medium">
                                            公司与兴业银行开展1项代销产品定制，金额0.9亿元；开展1项产品托管业务，金额0.5亿元。每年带来管理费收入50.0万元。
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-4">
                                    <span className="inline-flex items-center px-4 py-4.5 rounded-lg text-[14px] text-[15px] font-bold bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
                                      （四）对接人
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">我方对接人</h4>
                                          <p className="text-[14px] text-[#64748b] font-medium">资金运营部 童元珂</p>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9] flex items-start gap-4">
                                        <span className="text-[#2563eb] font-bold mt-0.5">▸</span>
                                        <div>
                                          <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1">对方对接人</h4>
                                          <p className="text-[14px] text-[#64748b] font-medium">贵阳分行 赵燕、方丽</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-8 pt-6">
                                <div className="flex items-center gap-4 border-b-2 border-blue-200 pb-3">
                                  <div className="w-8 h-8 rounded-lg bg-[#2563eb] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                    二
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900 tracking-tight">
                                    合作建议
                                  </h2>
                                </div>

                                <div className="space-y-3.5">
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9]">
                                    <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">增加授信额度</h4>
                                    <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                      当前公司的授信额度长期处于接近满量状态，建议适时增加额度，并向债券、短期融资券投资倾斜。适时发起对华创云信授信申请，拓展合作主体。
                                    </p>
                                  </div>
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9]">
                                    <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">推进代销合作</h4>
                                    <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                      参考与建设银行、浙商银行各60亿元左右的代销合作经验，根据兴业银行客群特色推动定制资管代销业务，为贵行客户提供多样化投资选择。
                                    </p>
                                  </div>
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border-l-[4px] border-[#2563eb] border-y border-r border-[#f1f5f9]">
                                    <h4 className="text-[15px] text-[16px] font-bold text-gray-900 mb-1.5">开展委外合作</h4>
                                    <p className="text-[13px] text-[14px] text-[#64748b] leading-relaxed font-medium">
                                      参考与贵州银行（37亿元）、平安银行（20亿元）的委外合作经验，围绕兴业银行或兴银理财需求定制委外产品，并优先将相关资管计划托管在兴业银行。
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="pt-10 text-center border-t border-gray-100">
                                <span className="text-[#94a3b8] text-[14px] font-medium">
                                  华创证券 · 2026年6月
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-white px-4 py-4 rounded-2xl border border-gray-100 shadow-sm space-y-10 relative">
                              <div className="text-center space-y-3 relative z-10 mb-12">
                                <h1 className="text-3xl text-[34px] font-black text-gray-900 tracking-tight">
                                  {selectedClient?.name}合作报告
                                </h1>
                                <p className="text-[15px] font-semibold text-gray-500 tracking-widest">
                                  华创证券 × {selectedClient?.name}
                                </p>
                              </div>

                              <div className="space-y-8">
                                <div className="flex items-center gap-4 border-b border-gray-100 pb-3">
                                  <div className="w-6 h-6 rounded-md bg-[#3b82f6] flex items-center justify-center">
                                    <div className="w-3 h-0.5 bg-white rounded-full"></div>
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900">
                                    合作情况
                                  </h2>
                                </div>

                                <div className="space-y-6">
                                  {/* 授信额度 */}
                                  <div className="space-y-4">
                                    <span className="inline-block px-4 py-4.5 bg-blue-50 text-blue-600 text-[14px] text-[15px] font-bold rounded-lg border border-blue-100">
                                      授信额度
                                    </span>
                                    <p className="text-[15px] text-[16px] text-gray-700 leading-relaxed font-medium">
                                      华创证券与{selectedClient?.name}
                                      及理财子授信额度合计35亿元，已使用28亿元，额度使用率达到
                                      <span className="text-red-500 font-bold">
                                        80%
                                      </span>
                                      ，处于接近饱和状态。具体来看，债券借贷占用22.5亿元、债券投资3.5亿元、同业拆借2亿元。当前80%的使用率已触及业务天花板，债券借贷（22.5亿元）接近分项上限。
                                    </p>
                                  </div>

                                  {/* 资金支持 */}
                                  <div className="space-y-4">
                                    <span className="inline-block px-4 py-4.5 bg-blue-50 text-blue-600 text-[14px] text-[15px] font-bold rounded-lg border border-blue-100">
                                      资金支持
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              债券投资
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                              {selectedClient?.name}
                                              累计购买公司发行债券4只，合计3.5亿元，体现双方互信的合作深度
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              短期资金
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                              今年以来累计拆入资金41亿元、债券回购210亿元，为自营业务提供充足短期流动性支持
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              债券借贷
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                              余额22亿元，长期保持较高规模，为该业务第一大合作银行
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 其他业务 */}
                                  <div className="space-y-4">
                                    <span className="inline-block px-4 py-4.5 bg-blue-50 text-blue-600 text-[14px] text-[15px] font-bold rounded-lg border border-blue-100">
                                      其他业务
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              定制资管
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium font-sans">
                                              2023年合作定制代销启明星1号固收资管产品，募集规模8800万元
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              理财认购
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium font-sans font-medium">
                                              今年以来公司通过
                                              {selectedClient?.name.replace(
                                                "银行",
                                                "",
                                              )}
                                              平台累计购买货基14亿元，购买现金管理类产品1亿元
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              短融募集专户
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium font-sans font-medium">
                                              公司专户2023年起转入
                                              {selectedClient?.name}
                                              ，每期资金沉淀规模5-15亿元
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 收入贡献 */}
                                  <div className="space-y-4">
                                    <span className="inline-block px-4 py-4.5 bg-blue-50 text-blue-600 text-[14px] text-[15px] font-bold rounded-lg border border-blue-100">
                                      收入贡献
                                    </span>
                                    <p className="text-[15px] text-gray-700 leading-relaxed font-medium">
                                      公司为{selectedClient?.name}
                                      定制资管产品每年带来管理费收入30万元。支持公司债券发行及短期资金虽未直接带来收入，但促进资金成本下行每年约节约费用45万元。
                                    </p>
                                  </div>

                                  {/* 对接人 */}
                                  <div className="space-y-4">
                                    <span className="inline-block px-4 py-4.5 bg-blue-50 text-blue-600 text-[14px] text-[15px] font-bold rounded-lg border border-blue-100">
                                      对接人
                                    </span>
                                    <div className="space-y-3.5">
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              我方对接人
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                              财务总监
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                        <div className="flex items-start gap-4">
                                          <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                          <div>
                                            <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                              对方对接人
                                            </h4>
                                            <p className="text-[14px] text-gray-600 mt-1 font-medium font-sans font-medium">
                                              省分行行领导
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-8 pt-6">
                                <div className="flex items-center gap-4 border-b border-gray-100 pb-3">
                                  <div className="w-6 h-6 rounded-md bg-[#3b82f6] flex items-center justify-center">
                                    <div className="w-3 h-0.5 bg-white rounded-full"></div>
                                    <div className="w-3 h-0.5 bg-white rounded-full absolute rotate-90"></div>
                                  </div>
                                  <h2 className="text-[20px] text-[22px] font-black text-gray-900">
                                    业务合作方向
                                  </h2>
                                </div>

                                <div className="space-y-3.5">
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                    <div className="flex items-start gap-4">
                                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                      <div>
                                        <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                          增加授信额度
                                        </h4>
                                        <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                          申请增加对华创证券授信额度，解决80%使用率天花板；同步发起对华创云信授信申请，拓展合作主体，增加额度来源。
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                    <div className="flex items-start gap-4">
                                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0 animate-pulse"></div>
                                      <div>
                                        <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                          探讨代销业务
                                        </h4>
                                        <p className="text-[14px] text-gray-600 mt-1 font-medium font-sans">
                                          基于与其他大行60亿元级代销合作经验，为
                                          {selectedClient?.name}
                                          各群定制资管代销产品；同步启动华创财富端代销
                                          {selectedClient?.name.replace(
                                            "银行",
                                            "",
                                          )}
                                          集团产品的合作，发挥客群互补优势。
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="bg-[#f8fafc] p-4 rounded-xl border border-[#f1f5f9]">
                                    <div className="flex items-start gap-4">
                                      <div className="mt-1.5 w-1.5 h-1.5 bg-[#3b82f6] rounded-full shrink-0"></div>
                                      <div>
                                        <h4 className="text-[15px] font-black text-[#1e3a8a]">
                                          探讨托管合作
                                        </h4>
                                        <p className="text-[14px] text-gray-600 mt-1 font-medium">
                                          推动资管计划委外合作，优先将相关资管计划托管账户开立在
                                          {selectedClient?.name}
                                          ，填补当前“有代销但无托管”的空白，提升资金沉淀稳定性。
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="pt-10 text-center">
                                <span className="text-gray-400 text-[14px] font-medium">
                                  华创证券 · 2026年4月
                                </span>
                              </div>
                            </div>
                          );
                        })()
                      : null}
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-100 flex justify-end gap-4 bg-[#FAF8F5]/30">
                <button
                  onClick={() => setIsSchemeModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors text-sm"
                >
                  关闭
                </button>
                <button
                  onClick={() =>
                    handleApplyScheme(selectedClient?.name || "浦发银行")
                  }
                  disabled={isGeneratingScheme}
                  className="px-4 py-2.5 rounded-xl font-bold bg-[#8B7355] text-white hover:bg-[#7A6244] shadow-md transition-all text-sm disabled:opacity-50"
                >
                  确认并保存
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col flex-1 min-h-0 w-full mx-auto overflow-hidden">
        {/* Dynamic header row with tab switching */}
        <div className="shrink-0 px-4 pt-7 flex items-center justify-between mb-4 gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              id="inst-back-btn"
              className="p-2.5 bg-white rounded-xl shadow-sm border border-gold/10 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div>
              <h2 className="text-[18px] font-extrabold flex items-center gap-4 text-[#333]">
                机构服务
              </h2>
            </div>
          </div>

          {/* Refresh button when client details/report is shown */}
          {selectedClient && (
            <button
              type="button"
              id="refresh-default-inst-btn"
              onClick={() => {
                clearCardLoadingTimers();
                setIsLoadingCard(false);
                setLoadingClientName(null);
                setSelectedClient(null);
                setSearchTerm("");
              }}
              className="p-2 text-gray-400 hover:text-[#8B7355] bg-transparent hover:bg-transparent transition-all cursor-pointer flex items-center justify-center active:scale-90"
              title="返回默认页面"
            >
              <RefreshCw size={18} className="stroke-[2.5]" />
            </button>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide px-4 pb-24">
          <div className="flex flex-col w-full">
          <AnimatePresence mode="wait">
          {isLoadingCard && loadingClientName ? (
            <motion.div
              key="card-loading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center justify-center py-12 px-2"
            >
              <div className="w-full bg-gradient-to-b from-white to-[#FDFCF9]/60 rounded-[24px] border border-[#E5E0D8]/80 p-8 shadow-[0_8px_32px_rgba(139,115,85,0.08)] flex flex-col items-center space-y-7">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-amber-100 border-t-[#8B7355] animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-[#8B7355] animate-pulse" />
                  </div>
                </div>

                <div className="text-center space-y-1.5">
                  <p className="text-[16px] font-black text-gray-900 tracking-tight">
                    机构客户大模型推理中
                  </p>
                  <p className="text-[12px] text-gray-500 font-medium">
                    正在为「{loadingClientName}」构建服务档案
                  </p>
                </div>

                <div className="w-full space-y-3">
                  {CARD_LOADING_STEPS.map((step, idx) => (
                    <div
                      key={step}
                      className={`flex items-center gap-3 text-[12px] transition-all duration-300 ${
                        idx < cardLoadingStep
                          ? "text-emerald-600"
                          : idx === cardLoadingStep
                            ? "text-[#8B7355] font-bold"
                            : "text-gray-300"
                      }`}
                    >
                      {idx < cardLoadingStep ? (
                        <CheckCircle size={15} className="shrink-0" />
                      ) : idx === cardLoadingStep ? (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-[#8B7355] border-t-transparent animate-spin shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-gray-200 shrink-0" />
                      )}
                      <span className="leading-snug">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : selectedClient ? (
            <motion.div
              key={`client-card-${selectedClient.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
            <>
              <div
                ref={clientCardRef}
                className="w-full bg-gradient-to-b from-white to-[#FDFCF9]/40 rounded-[24px] border border-[#E5E0D8]/80 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.04)] mb-3"
              >
              <div className="flex flex-col justify-between">
                <div className="space-y-4 pr-1">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100/70">
                    <div>
                      <h3 className="font-black text-[22px] mt-0.5 leading-tight">
                        {selectedClient.name}
                      </h3>
                    </div>
                    <div className="text-[#8B7355] font-black font-serif leading-none select-none flex items-baseline">
                      <span className="text-[36px]">
                        {selectedClient.level}
                      </span>
                      <span className="text-[18px] ml-0.5">级</span>
                    </div>
                  </div>

                  <div className="space-y-6 pt-3">
                    {/* Connection Quick Meta Cards */}
                    <div className="grid grid-cols-3 gap-2.5 pb-4 pt-1">
                      {/* 授信总额 */}
                      <div className="bg-white px-3.5 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col justify-center">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2 tracking-wide font-sans whitespace-nowrap">
                          授信总额
                        </span>
                        <div
                          className="flex flex-col gap-1"
                          title={(() => {
                            if (selectedClient.name === "浦发银行")
                              return "44.00亿元";
                            if (selectedClient.name === "兴业银行")
                              return "35.00亿元";
                            const ningboIdx = filteredClients.findIndex(
                              (c) => c.name === "宁波银行",
                            );
                            const currentIdx = filteredClients.findIndex(
                              (c) => c.name === selectedClient.name,
                            );
                            if (ningboIdx !== -1 && currentIdx >= ningboIdx)
                              return "10.00亿元";
                            return `${((selectedClient.id.charCodeAt(selectedClient.id.length - 1) % 9) + 2) * 5}.00亿元`;
                          })()}
                        >
                          <span className="text-[26px] font-black text-[#0F172A] leading-none font-serif tracking-tight flex items-baseline whitespace-nowrap">
                            {(() => {
                              if (selectedClient.name === "浦发银行")
                                return "44.0";
                              if (selectedClient.name === "兴业银行")
                                return "35.0";
                              const ningboIdx = filteredClients.findIndex(
                                (c) => c.name === "宁波银行",
                              );
                              const currentIdx = filteredClients.findIndex(
                                (c) => c.name === selectedClient.name,
                              );
                              if (ningboIdx !== -1 && currentIdx >= ningboIdx)
                                return "10.0";
                              return `${((selectedClient.id.charCodeAt(selectedClient.id.length - 1) % 9) + 2) * 5}.0`;
                            })()}
                            <span className="text-[11px] text-gray-500 font-medium font-sans ml-0.5">
                              亿元
                            </span>
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium font-sans whitespace-nowrap">
                            已使用
                            {selectedClient.name === "浦发银行" ? "7.5" : selectedClient.name === "兴业银行" ? "28.0" : "0"}
                            亿元
                          </span>
                        </div>
                      </div>

                      {/* 我方 */}
                      <div className="bg-white px-3.5 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_2px_8px_rgba(0,0,0,0.015)] flex flex-col">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2 tracking-wide font-sans whitespace-nowrap">
                          我方
                        </span>
                        <div className="space-y-2 w-full">
                          <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] mb-0.5 whitespace-nowrap">
                              对接部门
                            </span>
                            <span
                              className="text-[#0F172A] font-bold text-[11px] truncate"
                              title={
                                selectedClient.name === "浦发银行" || selectedClient.name === "兴业银行"
                                  ? "资金运营部"
                                  : "营业部"
                              }
                            >
                              {selectedClient.name === "浦发银行" || selectedClient.name === "兴业银行"
                                ? "资金运营部"
                                : "营业部"}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] mb-0.5 whitespace-nowrap">
                              对接人员
                            </span>
                            <span
                              className="text-[#0F172A] font-bold text-[11px] truncate"
                              title={
                                selectedClient.name === "浦发银行"
                                  ? "张绍兴"
                                  : selectedClient.name === "兴业银行"
                                  ? "童元珂"
                                  : selectedClient.servicePerson || "客户经理"
                              }
                            >
                              {selectedClient.name === "浦发银行"
                                ? "张绍兴"
                                : selectedClient.name === "兴业银行"
                                ? "童元珂"
                                : selectedClient.servicePerson || "客户经理"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 对方 */}
                      <div className="bg-white px-3.5 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_2px_8px_rgba(0,0,0,0.015)] flex flex-col">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2 tracking-wide font-sans whitespace-nowrap">
                          对方
                        </span>
                        <div className="space-y-2 w-full">
                          <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] mb-0.5 whitespace-nowrap">
                              对接部门
                            </span>
                            <span
                              className="text-[#0F172A] font-bold text-[11px] truncate"
                              title={
                                selectedClient.name === "浦发银行" || selectedClient.name === "兴业银行"
                                  ? "贵阳分行"
                                  : "同业部"
                              }
                            >
                              {selectedClient.name === "浦发银行" || selectedClient.name === "兴业银行"
                                ? "贵阳分行"
                                : "同业部"}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] mb-0.5 whitespace-nowrap">
                              对接人员
                            </span>
                            <span
                              className="text-[#0F172A] font-bold text-[11px] truncate"
                              title={
                                selectedClient.name === "浦发银行"
                                  ? "张寒冰"
                                  : selectedClient.name === "兴业银行"
                                  ? "赵燕、方丽"
                                  : selectedClient.contactPerson
                              }
                            >
                              {selectedClient.name === "浦发银行"
                                ? "张寒冰"
                                : selectedClient.name === "兴业银行"
                                ? "赵燕、方丽"
                                : selectedClient.contactPerson}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 融入资金 */}
                      <div className="bg-white px-3 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_2px_8px_rgba(0,0,0,0.015)] flex flex-col">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2.5 tracking-wide font-sans whitespace-nowrap">
                          融入资金
                        </span>
                        <div className="space-y-2 w-full">
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              购买公司债
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "1.0"
                                : selectedClient.name === "兴业银行"
                                ? "3.5"
                                : "0.5"}
                              亿
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              {selectedClient.name === "兴业银行" ? "购买次级债" : "购买短融"}
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "2.1"
                                : selectedClient.name === "兴业银行"
                                ? "0.5"
                                : "1.2"}
                              亿
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 固收业务 */}
                      <div className="bg-white px-3 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_2px_8px_rgba(0,0,0,0.015)] flex flex-col">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2.5 tracking-wide font-sans whitespace-nowrap">
                          固收业务
                        </span>
                        <div className="space-y-2 w-full">
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              {selectedClient.name === "兴业银行" ? "债券买卖" : "日均买卖"}
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "1.0"
                                : selectedClient.name === "兴业银行"
                                ? "1.7"
                                : "0.8"}
                              亿
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              一级买入
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "0.5"
                                : selectedClient.name === "兴业银行"
                                ? "0.7"
                                : "1.5"}
                              亿
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 资管业务 */}
                      <div className="bg-white px-3 py-4 rounded-[16px] border border-[#E5E0D8]/60 shadow-[0_2px_8px_rgba(0,0,0,0.015)] flex flex-col">
                        <span className="text-[12px] text-[#8B7355] font-medium block mb-2.5 tracking-wide font-sans whitespace-nowrap">
                          资管业务
                        </span>
                        <div className="space-y-2 w-full">
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              {selectedClient.name === "兴业银行" ? "代销产品" : "委外投资"}
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "0.5"
                                : selectedClient.name === "兴业银行"
                                ? "0.9"
                                : "0.2"}
                              亿
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-[10.5px]">
                            <span className="text-gray-500 whitespace-nowrap">
                              托管业务
                            </span>
                            <span className="text-[#0F172A] font-bold whitespace-nowrap">
                              {selectedClient.name === "浦发银行"
                                ? "1.7"
                                : selectedClient.name === "兴业银行"
                                ? "0.5"
                                : "0.3"}
                              亿
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Business Query Section (From Screenshot) */}
                    <div className="hidden bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-[#E5E0D8]/60 overflow-hidden flex-col">
                      <div className="px-4 pt-5">
                        <div className="flex justify-between items-center border-b border-[#F2ECE2] pb-0">
                          <div className="flex items-center gap-4">
                            <div
                              className="relative pb-3 cursor-pointer group animate-fadeIn"
                              onClick={() => setBizDirection("rongru")}
                            >
                              <span
                                className={`text-[15px] transition-colors ${bizDirection === "rongru" ? "font-black text-[#8B7355]" : "font-bold text-gray-400 hover:text-gray-600"}`}
                              >
                                融入
                              </span>
                              {bizDirection === "rongru" && (
                                <div className="absolute bottom-[-1.5px] left-0 w-full h-[3px] bg-[#8B7355] rounded-t-full"></div>
                              )}
                            </div>
                            <div
                              className="relative pb-3 cursor-pointer group animate-fadeIn"
                              onClick={() => setBizDirection("toufang")}
                            >
                              <span
                                className={`text-[15px] transition-colors ${bizDirection === "toufang" ? "font-black text-[#8B7355]" : "font-bold text-gray-400 hover:text-gray-600"}`}
                              >
                                投放
                              </span>
                              {bizDirection === "toufang" && (
                                <div className="absolute bottom-[-1.5px] left-0 w-full h-[3px] bg-[#8B7355] rounded-t-full"></div>
                              )}
                            </div>
                          </div>

                          {(() => {
                            const allCategories =
                              bizDirection === "rongru"
                                ? ["融资", "资管", "固收"]
                                : ["理财", "资管", "固收"];
                            const allTableData = getDynamicBizRecords(
                              selectedClient?.name || "",
                              bizDirection,
                              allCategories,
                            );
                            const totalSum = allTableData
                              .reduce(
                                (sum, item) =>
                                  sum + (parseFloat(item.amount) || 0),
                                0,
                              )
                              .toFixed(2);
                            return (
                              <div className="text-[13px] text-gray-500 font-medium pb-2 select-none">
                                {bizDirection === "rongru" ? "融入" : "投放"}
                                共计
                                <span className="text-[#8B7355] font-mono font-bold mx-1">
                                  {allTableData.length}
                                </span>
                                笔，合计金额
                                <span className="text-[#8B7355] font-mono font-bold mx-1">
                                  {totalSum}
                                </span>
                                亿元
                              </div>
                            );
                          })()}
                        </div>

                        <div className="flex justify-between items-center py-4">
                          <div className="flex items-center gap-4.5 flex-wrap">
                            {(bizDirection === "rongru"
                              ? ["融资", "资管", "固收"]
                              : ["理财", "资管", "固收"]
                            ).map((opt) => {
                              const isSelected =
                                bizDirection === "rongru"
                                  ? selectedRongruOption === opt
                                  : selectedToufangOption === opt;

                              return (
                                <button
                                  key={opt}
                                  onClick={() => {
                                    if (bizDirection === "rongru") {
                                      setSelectedRongruOption(opt);
                                    } else {
                                      setSelectedToufangOption(opt);
                                    }
                                  }}
                                  className={`px-4.5 py-4.5 rounded-full border text-[13px] transition-all cursor-pointer flex items-center gap-1.5 select-none ${
                                    isSelected
                                      ? "border-[#8B7355] bg-[#8B7355]/5 text-[#8B7355] font-black shadow-[0_1px_4px_rgba(139,115,85,0.06)]"
                                      : "border-[#E5E0D8]/80 bg-white text-gray-400 font-bold hover:border-[#8B7355]/30 hover:text-gray-600"
                                  }`}
                                >
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          <div className="text-gray-400 text-xs flex items-center gap-1 select-none font-medium">
                            {(() => {
                              const currentCategory =
                                bizDirection === "rongru"
                                  ? selectedRongruOption
                                  : selectedToufangOption;
                              const currentTableData = getDynamicBizRecords(
                                selectedClient?.name || "",
                                bizDirection,
                                [currentCategory],
                              );
                              const totalSum = currentTableData
                                .reduce(
                                  (sum, item) =>
                                    sum + (parseFloat(item.amount) || 0),
                                  0,
                                )
                                .toFixed(2);
                              return (
                                <span>
                                  共计
                                  <span className="text-[#8B7355] font-mono font-bold mx-1">
                                    {currentTableData.length}
                                  </span>
                                  笔，合计金额
                                  <span className="text-[#8B7355] font-mono font-bold mx-1">
                                    {totalSum}
                                  </span>
                                  亿元
                                </span>
                              );
                            })()}
                            <button
                              onClick={() => {
                                const currentCategory =
                                  bizDirection === "rongru"
                                    ? selectedRongruOption
                                    : selectedToufangOption;
                                setMoreBizModalDir(bizDirection);
                                setMoreBizModalCategory(currentCategory);
                                setIsMoreBizRecordsModalOpen(true);
                              }}
                              className="ml-2 hover:bg-gray-100 p-1.5 rounded-md transition-colors"
                              title="放大查看明细"
                            >
                              <Maximize2 className="w-4 h-4 text-gray-400 hover:text-[#8B7355]" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-[#F2ECE2] p-4 bg-[#FAF8F5]/30">
                        <div className="flex flex-col gap-3">
                          {(() => {
                            const currentCategory =
                              bizDirection === "rongru"
                                ? selectedRongruOption
                                : selectedToufangOption;
                            const isAssetMgmt = currentCategory === "资管";
                            const isGushou = currentCategory === "固收";
                            const currentTableData = getDynamicBizRecords(
                              selectedClient?.name || "",
                              bizDirection,
                              [currentCategory],
                            );
                            const displayedData = currentTableData.slice(0, 3);

                            if (displayedData.length === 0) {
                              return (
                                <div className="py-8 text-center text-gray-400 font-semibold bg-white rounded-xl border border-[#E5E0D8]/60">
                                  暂无符合该分类的业务记录详情
                                </div>
                              );
                            }

                            return displayedData.map((item, idx) => {
                              // Determine second column content (badge) or status value
                              let secondCol = null;
                              if (isGushou) {
                                secondCol = (
                                  <span
                                    className={`inline-block px-2.5 py-1 rounded text-[11px] font-black leading-none ${item.tradeDirection === "卖出" || (bizDirection === "rongru" && !item.tradeDirection) ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"}`}
                                  >
                                    {item.tradeDirection ||
                                      (bizDirection === "rongru"
                                        ? "卖出"
                                        : "买入")}
                                  </span>
                                );
                              } else if (isAssetMgmt) {
                                secondCol = (
                                  <span className="inline-block px-2.5 py-1 rounded text-[11px] font-black leading-none bg-emerald-50 text-emerald-800">
                                    {item.type}
                                  </span>
                                );
                              } else {
                                secondCol = (
                                  <span className="inline-block px-2.5 py-1 rounded text-[11px] font-black leading-none bg-[#8B7355]/10 text-[#8B7355]">
                                    {item.type}
                                  </span>
                                );
                              }

                              // Determine department and personnel
                              let dept = "";
                              let person = "";
                              if (isGushou) {
                                dept = item.team || "固定收益部";
                                person = item.person || "邱杰";
                              } else if (isAssetMgmt) {
                                dept = item.team || "资管业务一部";
                                person = item.person || "和敬民";
                              } else {
                                dept = item.team || "资金运营部";
                                person = item.person || "张绍兴";
                              }

                              const formattedAmount =
                                item.amount && !isNaN(Number(item.amount))
                                  ? parseFloat(item.amount).toFixed(2)
                                  : item.amount;

                              return (
                                <div
                                  key={idx}
                                  className="bg-white border border-[#E5E0D8]/60 rounded-[14px] p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.015)] transition-colors hover:border-[#8B7355]/30 cursor-pointer"
                                >
                                  <div className="flex justify-between items-start mb-2.5 gap-2">
                                    <div className="font-bold text-gray-800 text-[14px] leading-snug line-clamp-2">
                                      {item.bond || item.name}
                                    </div>
                                    <div className="shrink-0">{secondCol}</div>
                                  </div>
                                  <div className="flex justify-between items-end mt-1">
                                    <div className="space-y-1.5">
                                      <div className="text-[12px] text-gray-500 font-mono">
                                        {formatYYYYMMDD(item.date)}
                                      </div>
                                      <div className="text-[12px] text-gray-600 font-medium">
                                        {dept} ·{" "}
                                        <span className="text-gray-400">
                                          {person}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="text-[16px] font-black text-[#0F172A] font-serif tracking-tight">
                                      {formattedAmount}{" "}
                                      <span className="text-[12px] text-gray-400 font-sans font-medium">
                                        亿元
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              );
                            });
                          })()}
                        </div>

                        {/* Limit display to 5 and show View More if there are more records */}
                        {(() => {
                          const currentCategory =
                            bizDirection === "rongru"
                              ? selectedRongruOption
                              : selectedToufangOption;
                          const currentTableData = getDynamicBizRecords(
                            selectedClient?.name || "",
                            bizDirection,
                            [currentCategory],
                          );
                          if (currentTableData.length > 3) {
                            return (
                              <div className="border-t border-[#F2ECE2] p-4.5 text-center bg-[#FAF8F5]/50 flex justify-center items-center">
                                <button
                                  onClick={() => {
                                    setMoreBizModalDir(bizDirection);
                                    setMoreBizModalCategory(currentCategory);
                                    setIsMoreBizRecordsModalOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E5E0D8]/80 text-[12.5px] text-[#8B7355] hover:text-[#7A6244] hover:bg-gray-50 font-black shadow-sm transition-all cursor-pointer"
                                >
                                  <span>
                                    查看全部 {currentTableData.length} 条「
                                    {currentCategory}」明细记录
                                  </span>
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            );
                          }
                          return null;
                        })()}
                      </div>
                    </div>

                    {/* Quick Statistics banner (Hidden as requested) */}

                    {/* 机构分类分级智能模型评测 */}
                    <div className="hidden relative">
                      <div
                        className={`bg-[#FAF8F5] p-4 rounded-[20px] border border-[#E5E0D8]/80 space-y-4 shadow-sm transition-all ${selectedClient.industry !== "银行" ? "opacity-40 grayscale pointer-events-none" : ""}`}
                      >
                        <div className="flex justify-between items-center pb-3 border-b border-[#F2ECE2]">
                          <div className="flex items-center gap-4">
                            <Building className="w-5 h-5 text-[#8B7355]" />
                            <span className="text-[14px] font-black text-[#333]">
                              机构客户模型
                            </span>
                            <span
                              className={`ml-2 text-[11px] font-bold px-4 py-4 rounded ${
                                getClientModelTab(selectedClient.name) ===
                                "国有大行"
                                  ? "bg-sky-50 text-sky-700"
                                  : getClientModelTab(selectedClient.name) ===
                                      "股份制银行"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-[#8B7355]"
                              }`}
                            >
                              {getClientModelTab(selectedClient.name)}
                            </span>
                          </div>
                          <span className="text-[12px] text-gray-500 font-bold">
                            当前级别:{" "}
                            <span
                              className={`font-black px-4.5 py-4 rounded text-[12px] border ${
                                (updatedLevels[selectedClient.name]?.level ||
                                  selectedClient.level) === "S"
                                  ? "bg-rose-50 text-rose-700 border-rose-100"
                                  : (updatedLevels[selectedClient.name]
                                        ?.level || selectedClient.level) === "A"
                                    ? "bg-amber-50 text-amber-800 border-amber-200/50"
                                    : (updatedLevels[selectedClient.name]
                                          ?.level || selectedClient.level) ===
                                        "B"
                                      ? "bg-blue-50 text-blue-700 border-blue-100"
                                      : "bg-emerald-50 text-emerald-700 border-emerald-100"
                              }`}
                            >
                              {updatedLevels[selectedClient.name]?.level ||
                                selectedClient.level}{" "}
                              级
                            </span>
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-4 mt-1">
                            <button
                              onClick={() => {
                                setJustViewMetrics(true);
                                setIsViewingAllModels(false);
                                setModelTab(
                                  getClientModelTab(selectedClient.name),
                                );
                                setIsModelModalOpen(true);
                                setIsCalculating(false);
                              }}
                              className="text-[12px] font-black text-[#8B7355] hover:text-[#7A6244] border border-[#8B7355]/25 hover:border-[#8B7355]/50 rounded-xl py-2.5 px-4 text-center bg-white shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <TrendingUp className="w-4 h-4 text-[#8B7355]" />
                              模型详情
                            </button>

                            <button
                              onClick={() => {
                                setJustViewMetrics(false);
                                setIsViewingAllModels(false);
                                setModelTab(
                                  getClientModelTab(selectedClient.name),
                                );
                                setIsModelModalOpen(true);
                                runCalculation();
                              }}
                              className="text-[12px] font-black text-white bg-gradient-to-r from-[#8B7355] to-[#D4B886] hover:from-[#7A6244] hover:to-[#C1A573] rounded-xl py-2.5 px-4 text-center shadow-[0_4px_12px_rgba(139,115,85,0.2)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <RefreshCw className="w-4 h-4 text-white animate-spin-slow" />
                              机构客户模型
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 业务智能服务方案生成与协同中枢 */}
                    <div className="hidden bg-white p-4 rounded-[20px] border border-[#E5E0D8]/80 space-y-4 shadow-sm">
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-4">
                          <Sparkles className="w-5 h-5 text-[#8B7355] animate-pulse" />
                          <span className="text-[14px] font-black text-gray-900">
                            报告生成模型
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          runSchemeCalculation(selectedClient.name)
                        }
                        disabled={isGeneratingScheme}
                        className="w-full flex items-center justify-center gap-4.5 rounded-xl border border-indigo-100 hover:border-indigo-300 bg-indigo-50/10 hover:bg-indigo-50/40 transition-all cursor-pointer text-center group disabled:opacity-50"
                      >
                        <FileText className="w-4.5 h-4.5 text-indigo-650" />
                        <span className="text-[13px] font-black text-indigo-900">
                          {isGeneratingScheme ? "正在生成..." : "生成合作报告"}
                        </span>
                      </button>

                      {/* History list */}
                      {generatedSchemes[selectedClient.name] &&
                        generatedSchemes[selectedClient.name].history.length >
                          0 && (
                          <div className="bg-[#FAF8F5] p-4 rounded-xl border border-dashed border-[#8B7355]/30 space-y-3 text-[12px]">
                            <div className="text-[11px] text-gray-400 font-bold">
                              合作报告历史：
                            </div>
                            <div className="space-y-2">
                              {generatedSchemes[
                                selectedClient.name
                              ].history.map((scheme, idx) => (
                                <div
                                  key={scheme.id}
                                  className="flex justify-between items-center text-[12.5px] border-b border-[#F2ECE2]/30 pb-2 last:border-0 last:pb-0 gap-4"
                                >
                                  <span className="font-bold text-[#333] truncate flex-1">
                                    {scheme.title}
                                  </span>
                                  <div className="flex items-center gap-4 shrink-0">
                                    <span className="text-[10px] text-gray-400 font-normal">
                                      {scheme.date.includes("系统")
                                        ? scheme.date
                                        : `生成时间 ${scheme.date}`}
                                    </span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setGeneratedSchemes((prev) => ({
                                          ...prev,
                                          [selectedClient.name]: {
                                            ...prev[selectedClient.name],
                                            history: prev[
                                              selectedClient.name
                                            ].history.filter(
                                              (h) => h.id !== scheme.id,
                                            ),
                                          },
                                        }));
                                      }}
                                      className="text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                                      title="删除"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        // Logic: for now, modal always shows the clicked history item (by moving it to the top)
                                        setGeneratedSchemes((prev) => {
                                          const history = [
                                            ...(prev[selectedClient.name]
                                              ?.history || []),
                                          ];
                                          const item = history.splice(
                                            idx,
                                            1,
                                          )[0];
                                          return {
                                            ...prev,
                                            [selectedClient.name]: {
                                              ...prev[selectedClient.name],
                                              history: [item, ...history],
                                            },
                                          };
                                        });
                                        setIsSchemeModalOpen(true);
                                      }}
                                      className="text-[11px] text-[#8B7355] font-black hover:text-[#7A6244] underline cursor-pointer"
                                    >
                                      查看
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>

                    {/* Alert Message */}
                    {selectedClient.alertMsg && (
                      <div className="p-4 rounded-[16px] bg-red-50/50 border border-red-200/60 text-red-950 text-xs space-y-2">
                        <strong className="font-black flex items-center gap-1.5 text-red-700">
                          <AlertCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                          <span>服务预警！</span>
                        </strong>
                        <p className="text-gray-650 font-semibold leading-relaxed">
                          {selectedClient.name === "中国工商银行"
                            ? "代销规模同比下滑16%，已请牵头团队协调业务团队跟进优化"
                            : `检测到该合作渠道的【${selectedClient.alertMsg}】指标异常。当前已提请营业部协调专班积极介入跟进。`}
                        </p>
                      </div>
                    )}

                    {/* Interactive Collaborative Case Section (In-flight status monitoring) */}
                    <div className="hidden pt-2">
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2.5">
                        待办事项
                      </h4>

                      {selectedClient.name === "浦发银行" ||
                      selectedClient.name === "兴银理财" ? (
                        <div className="p-4.5 rounded-[16px] bg-amber-50/15 border border-[#8B7355]/20 space-y-3 shadow-[0_4px_20px_rgba(139,115,85,0.01)] font-sans">
                          <div className="flex justify-between items-center pb-2 border-b border-amber-900/10">
                            <div className="flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                              <h5 className="text-[12px] font-black text-amber-950">
                                事项时间轴
                              </h5>
                            </div>
                            <span className="text-[9px] bg-amber-100 text-amber-800 px-4 py-4.5 rounded font-mono font-black select-none">
                              {selectedClient.name === "浦发银行"
                                ? "高管拜访"
                                : "公司债推介专题"}
                            </span>
                          </div>

                          {selectedClient.name === "浦发银行" ? (
                            <div className="space-y-3.5 text-xs text-amber-950">
                              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                                浦发银行贵州省分行行长带队，拟于本月15日拜访公司高管。围绕债券投资、产品代销等方面，探讨下阶段合作方向
                              </p>

                              <div className="space-y-3 relative pl-4 border-l border-dashed border-amber-900/10 ml-1.5 text-[11.5px]">
                                {/* S1 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-blue-500 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333]">
                                      1 发起
                                    </span>
                                    <p className="text-gray-400 text-[10.5px]">
                                      员工工作台（刘某）反馈信息
                                    </p>
                                  </div>
                                </div>

                                {/* S2 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-amber-500 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333] flex items-center gap-1">
                                      2 准备
                                    </span>
                                    <span className="text-[10px] text-gray-400 block font-medium">
                                      已自动生成合作报告，给出交流建议
                                    </span>
                                    <div className="mt-1">
                                      <button
                                        onClick={() =>
                                          runSchemeCalculation(
                                            selectedClient.name,
                                          )
                                        }
                                        disabled={isGeneratingScheme}
                                        className={`px-4.5 py-4 text-[10px] rounded-lg font-black transition-all cursor-pointer disabled:opacity-50 ${
                                          case1DocGenerated
                                            ? "bg-amber-100 text-amber-800 border border-amber-250 font-bold"
                                            : "bg-[#8B7355] text-white hover:bg-[#7A6244] shadow-sm"
                                        }`}
                                      >
                                        {isGeneratingScheme
                                          ? "⚡ 正在生成报告..."
                                          : case1DocGenerated
                                            ? "📋 合作报告已装载"
                                            : "⚡ 合作报告"}
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {/* S3 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-gray-300 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-gray-400">
                                      3 执行
                                    </span>
                                  </div>
                                </div>

                                {/* S4 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-gray-300 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-gray-400">
                                      4 反馈
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3.5 text-xs text-amber-950">
                              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                                大公司临时发债路演，AI
                                精准捕捉兴银理财子申购配置要项：
                              </p>

                              <div className="space-y-3 relative pl-4 border-l border-dashed border-amber-900/10 ml-1.5 text-[11.5px]">
                                {/* S1 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-blue-500 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333]">
                                      1 智能精准圈定推荐
                                    </span>
                                    <p className="text-gray-400 text-[10.5px]">
                                      大模型智能定位意向偏好并推荐兴银理财
                                    </p>
                                  </div>
                                </div>

                                {/* S2 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-amber-500 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333]">
                                      2 实质审核备考合规要件
                                    </span>
                                    <span className="text-[10px] text-gray-400 block font-medium">
                                      无重大诉讼及穿透底座一键同步
                                    </span>
                                    <div className="mt-1">
                                      <button
                                        onClick={() => {
                                          setCase2DocGenerated(
                                            !case2DocGenerated,
                                          );
                                        }}
                                        className={`px-4.5 py-4 text-[10px] rounded-lg font-black transition-all ${
                                          case2DocGenerated
                                            ? "bg-amber-100 text-amber-800 border border-amber-250"
                                            : "bg-[#8B7355] text-white hover:bg-[#7A6244] shadow-sm"
                                        }`}
                                      >
                                        {case2DocGenerated
                                          ? "📋 穿透说明及诉讼函已投递"
                                          : "⚡ 自动归集自律要件合规包"}
                                      </button>
                                    </div>
                                    <AnimatePresence>
                                      {case2DocGenerated && (
                                        <motion.div
                                          initial={{ opacity: 0, height: 0 }}
                                          animate={{
                                            opacity: 1,
                                            height: "auto",
                                          }}
                                          exit={{ opacity: 0, height: 0 }}
                                          className="overflow-hidden mt-1.5"
                                        >
                                          <ul className="text-[10px] space-y-1 bg-amber-50/20 p-4 rounded-lg border border-[#8B7355]/10 text-amber-900 list-disc pl-4 font-medium">
                                            <li>
                                              <strong>股权底座：</strong>
                                              主营股东及控股权深度穿透，透明且符合白名单安全偏好。
                                            </li>
                                            <li>
                                              <strong>经营状况报告：</strong>
                                              华创证券近两季资本充足率以及经营良势，无债务积压。
                                            </li>
                                            <li>
                                              <strong>诉讼说明函：</strong>
                                              出具无任何重大诉讼或阻碍违规仲裁说明。
                                            </li>
                                          </ul>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                </div>

                                {/* S3 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-indigo-500 border border-white"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333]">
                                      3 支撑与销售路演
                                    </span>
                                    <span className="text-[10px] text-gray-400 block font-medium">
                                      大公司债路演期间，实时对接买方理财子的配置额度变动
                                    </span>
                                    <div className="mt-1">
                                      <button
                                        onClick={() => {
                                          setCase2Dispatched("processing");
                                          setTimeout(() => {
                                            setCase2Dispatched("done");
                                            setActionDoneMsg(
                                              "【簿记智能服务】已更新主体股权与发行支持文件至兴银理财投债终端！",
                                            );
                                            setTimeout(
                                              () => setActionDoneMsg(null),
                                              3500,
                                            );
                                            setCase2ShowFeedback(true);
                                          }, 1300);
                                        }}
                                        disabled={case2Dispatched === "done"}
                                        className={`px-4.5 py-4 text-[10px] rounded-lg font-black transition-all ${
                                          case2Dispatched === "done"
                                            ? "bg-emerald-100 text-emerald-800 border border-emerald-250"
                                            : case2Dispatched === "processing"
                                              ? "bg-gray-150 text-gray-400 cursor-wait"
                                              : "bg-[#8B7355] text-white hover:bg-[#7A6244] shadow-sm"
                                        }`}
                                      >
                                        {case2Dispatched === "done"
                                          ? "✓ 簿记服务已就位"
                                          : case2Dispatched === "processing"
                                            ? "正在推送指令..."
                                            : "⚡ 一键推送推介通道"}
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {/* S4 */}
                                <div className="relative">
                                  <span className="absolute -left-[20px] top-0.5 w-3 h-3 rounded-full bg-emerald-500 border border-white animate-pulse"></span>
                                  <div>
                                    <span className="font-extrabold text-[#333]">
                                      4 合作事项落地反馈
                                    </span>
                                    {case2ShowFeedback ? (
                                      <div className="mt-1.5 p-4 bg-[#F0FDF4] rounded-lg border border-emerald-250 text-[10.5px] text-emerald-950 font-bold space-y-1 leading-relaxed">
                                        <div className="text-emerald-700">
                                          🎯 兴银理财意向：申购华创证券债
                                          1.25亿元
                                        </div>
                                        <div className="text-emerald-700">
                                          🎯 双向通道：自营通道成功达成交易
                                        </div>
                                      </div>
                                    ) : (
                                      <p className="text-gray-400 text-[10px] mt-0.5">
                                        [等待一键指派协同下发回传反馈]
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : pipelines.some(
                          (p) => p.clientName === selectedClient.name,
                        ) ? (
                        <div className="space-y-3">
                          {pipelines
                            .filter((p) => p.clientName === selectedClient.name)
                            .map((p) => (
                              <div
                                key={p.id}
                                className="p-4.5 rounded-[16px] bg-amber-50/15 border border-[#8B7355]/20 shadow-sm relative overflow-hidden group"
                              >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#8B7355] opacity-50"></div>
                                <div className="flex justify-between items-start mb-2 pl-2">
                                  <h5 className="text-[13px] font-black text-gray-900 group-hover:text-[#8B7355] transition-colors">
                                    {p.title}
                                  </h5>
                                  <span className="text-[9px] bg-[#8B7355]/10 text-[#8B7355] font-bold px-4 py-4.5 rounded">
                                    {p.timeLimit}
                                  </span>
                                </div>
                                <p className="text-[11.5px] text-gray-600 pl-2 leading-relaxed">
                                  {p.aiRecommendation}
                                </p>
                                <div className="mt-3 pl-2 flex justify-end">
                                  <button
                                    onClick={() =>
                                      handleExecuteAction(p.title, p.clientName)
                                    }
                                    disabled={p.status === "completed"}
                                    className={`text-[10px] px-3 py-4.5 rounded-lg font-bold transition-colors ${p.status === "completed" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-gray-900 text-white hover:bg-[#8B7355] shadow-sm"}`}
                                  >
                                    {p.status === "completed"
                                      ? "已排期部署"
                                      : "立即处理与排期"}
                                  </button>
                                </div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="h-[120px] rounded-[16px] bg-gray-50/50 border border-[#E5E0D8]/60 flex flex-col items-center justify-center p-4 text-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.01)]">
                          <span className="text-gray-400 font-extrabold text-[11.5px]">
                            当前客户暂无待办事项
                          </span>
                          <span className="text-gray-300 text-[10px] font-bold mt-1 font-mono">
                            可通过跑批更新生成智能待办
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Premium Card Footer with Copy and Forward simple icons */}
                <div className="flex justify-end gap-2.5 mt-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const copyText = `【${selectedClient.name} - 机构服务档案】\n评级：${selectedClient.level}级\n授信总额：${selectedClient.name === "浦发银行" ? "44.0" : "10.0"}亿\n特色说明：${selectedClient.name === "浦发银行" ? "可用授信空间充裕，建议挖掘债券投资、资管代销合作。" : "重点服务产业协同，建议开展托管及产品多向推介合作。"}`;
                      navigator.clipboard.writeText(copyText);
                      setActionDoneMsg("已成功复制机构服务卡片详情！");
                      setTimeout(() => setActionDoneMsg(null), 3000);
                    }}
                    className="p-1.5 rounded-full text-gray-400 hover:text-[#8B7355] hover:bg-[#FAF8F5] transition-all cursor-pointer hover:scale-110 active:scale-95"
                    title="复制"
                  >
                    <Copy size={18} className="stroke-[2.2]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActionDoneMsg(
                        `已成功转发【${selectedClient.name}】的服务卡片至协同专班工作群！`,
                      );
                      setTimeout(() => setActionDoneMsg(null), 3500);
                    }}
                    className="p-1.5 rounded-full text-gray-400 hover:text-[#8B7355] hover:bg-[#FAF8F5] transition-all cursor-pointer hover:scale-110 active:scale-95"
                    title="转发"
                  >
                    <Forward size={18} className="stroke-[2.2]" />
                  </button>
                </div>
              </div>
            </div>
            {selectedClient.name === "浦发银行" && (
              <div className="mt-2 flex flex-col items-start justify-start w-full px-1 space-y-4">
                <div className="flex items-center justify-start w-full">
                  <button
                    type="button"
                    id="generate-spdb-report-btn"
                    onClick={handleGenerateSpdbReport}
                    disabled={isDownloadingReport}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-amber-100/50 hover:from-amber-100 hover:to-amber-200/50 text-[#8B7355] border border-amber-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all duration-300 cursor-pointer active:scale-95 group"
                  >
                    <Sparkles size={16} className="text-amber-500 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
                    <span>生成浦发银行《合作报告》</span>
                  </button>
                </div>

                {showSpdbReport && (
                  <div 
                    id="spdb-report-preview-card"
                    className="w-full bg-gradient-to-r from-amber-50/60 to-orange-50/40 rounded-xl border border-amber-200/70 p-4 flex flex-col gap-3.5 animate-fadeIn text-left shadow-[0_2px_12px_rgba(139,115,85,0.03)]"
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 shrink-0 select-none shadow-xs">
                        <FileText size={20} className="stroke-[2] text-[#8B7355]" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm leading-tight">
                        浦发银行《合作报告》已就绪
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-2.5 w-full">
                      <button
                        type="button"
                        id="preview-spdb-report-btn"
                        onClick={() => setShowPreviewModal(true)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-amber-50/60 text-[#8B7355] border border-amber-200/80 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                      >
                        <Eye size={13} className="text-[#8B7355]" />
                        <span>在线预览</span>
                      </button>
                      <button
                        type="button"
                        id="download-spdb-report-btn"
                        onClick={handleDownloadSpdbReport}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#8B7355] hover:bg-[#705B43] text-white py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                      >
                        <Download size={13} />
                        <span>下载报告</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {selectedClient.name === "兴业银行" && (
              <div className="mt-2 flex flex-col items-start justify-start w-full px-1 space-y-4">
                <div className="flex items-center justify-start w-full">
                  <button
                    type="button"
                    id="generate-cib-report-btn"
                    onClick={handleGenerateCibReport}
                    disabled={isDownloadingReport}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-amber-100/50 hover:from-amber-100 hover:to-amber-200/50 text-[#8B7355] border border-amber-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all duration-300 cursor-pointer active:scale-95 group"
                  >
                    <Sparkles size={16} className="text-amber-500 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
                    <span>生成兴业银行《合作报告》</span>
                  </button>
                </div>

                {showCibReport && (
                  <div 
                    id="cib-report-preview-card"
                    className="w-full bg-gradient-to-r from-amber-50/60 to-orange-50/40 rounded-xl border border-amber-200/70 p-4 flex flex-col gap-3.5 animate-fadeIn text-left shadow-[0_2px_12px_rgba(139,115,85,0.03)]"
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 shrink-0 select-none shadow-xs">
                        <FileText size={20} className="stroke-[2] text-[#8B7355]" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm leading-tight">
                        兴业银行《合作报告》已就绪
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-2.5 w-full">
                      <button
                        type="button"
                        id="preview-cib-report-btn"
                        onClick={() => setShowPreviewModal(true)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-amber-50/60 text-[#8B7355] border border-amber-200/80 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                      >
                        <Eye size={13} className="text-[#8B7355]" />
                        <span>在线预览</span>
                      </button>
                      <button
                        type="button"
                        id="download-cib-report-btn"
                        onClick={handleDownloadCibReport}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#8B7355] hover:bg-[#705B43] text-white py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                      >
                        <Download size={13} />
                        <span>下载报告</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            </>
            </motion.div>
          ) : null}
          </AnimatePresence>
          </div>
        </div>

        {/* Model Modal / Classification / Grading */}
        <AnimatePresence>
          {isModelModalOpen && (
            <div className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm sm:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setIsModelModalOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl w-full max-w-[500px] flex flex-col p-6 space-y-6"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#8B7355]/10 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-[#8B7355]" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-extrabold text-gray-900 leading-tight">
                        客户分级评定
                      </h3>
                      <p className="text-[12px] font-medium text-gray-500 mt-0.5">
                        {selectedClient?.name} 自动评级结果
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsModelModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Body */}
                <div className="space-y-4">
                  {isCalculating ? (
                    <div className="flex flex-col items-center justify-center bg-gray-50 p-8 rounded-2xl border border-gray-100 min-h-[220px]">
                      <div className="relative w-16 h-16 mb-4">
                        <div className="absolute inset-0 rounded-full border-4 border-gray-100 border-t-[#8B7355] animate-spin"></div>
                      </div>
                      <div className="text-sm font-bold text-gray-900 mb-2">正在进行大模型客户分级计算</div>
                      <div className="text-xs text-gray-500 font-mono h-4">
                        {calculationStep === 0 && "正在拉取客户多维业务数据..."}
                        {calculationStep === 1 && "正在注入大模型分级评价指标体系..."}
                        {calculationStep === 2 && "正在执行多指标模糊综合评价推理..."}
                        {calculationStep === 3 && "正在生成定量及定性融合分析结果..."}
                        {calculationStep === 4 && "正在封装最终评级结果与决策建议..."}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <div className="text-[13px] text-gray-500 font-bold mb-3">评级变动</div>
                      <div className="flex items-center gap-4 text-2xl font-black">
                        {(() => {
                          const srcLvl = selectedClient?.level || "C";
                          const tgtLvl = srcLvl === "A" ? "A" : srcLvl === "B" ? "A" : "B";
                          return (
                            <>
                              <span className="text-gray-400">
                                {srcLvl}级
                              </span>
                              <ArrowRight className="text-[#8B7355] w-6 h-6 animate-pulse" />
                              <span className="text-[#8B7355]">
                                {tgtLvl}级
                              </span>
                            </>
                          );
                        })()}
                      </div>
                      <div className="text-[12px] text-gray-600 bg-amber-50/50 p-3 rounded-xl border border-amber-100 mt-4 text-left leading-relaxed font-medium">
                        {getAnalysisText(selectedClient?.name || "")}
                      </div>
                    </div>
                  )}
                </div>
                {!isCalculating && (
                  <button
                    onClick={() =>
                      handleConfirmRating(selectedClient?.name || "浦发银行")
                    }
                    className="w-full py-3.5 bg-[#8B7355] hover:bg-[#7A6244] text-white rounded-xl font-bold text-[14px] shadow-md transition-all active:scale-[0.98]"
                  >
                    确认更新客户分级
                  </button>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* More Business Records View More Modal */}
        <AnimatePresence>
          {isMoreBizRecordsModalOpen && (
            <div className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center sm:p-4 bg-slate-900/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setIsMoreBizRecordsModalOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl w-full max-h-[85vh] flex flex-col"
              >
                <div className="p-5 border-b border-[#E5E0D8] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#8B7355]/10 rounded-full flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5 text-[#8B7355]" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-extrabold text-gray-900 leading-tight">
                        {moreBizModalCategory}明细清单
                      </h3>
                      <p className="text-[12px] font-medium text-gray-500 mt-0.5">
                        {selectedClient?.name} 历史合作记录
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMoreBizRecordsModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="p-4 overflow-y-auto bg-gray-50/50 flex-1">
                  <div className="flex flex-col gap-3">
                    {getDynamicBizRecords(
                      selectedClient?.name || "",
                      moreBizModalDir,
                      [moreBizModalCategory],
                    ).map((item, idx) => {
                      const isGushou = moreBizModalCategory === "固收";
                      let badgeText =
                        item.tradeDirection ||
                        item.type ||
                        item.category ||
                        moreBizModalCategory;
                      let badgeColor = "bg-[#8B7355]/10 text-[#8B7355]";

                      if (isGushou) {
                        badgeColor =
                          badgeText === "卖出" ||
                          (moreBizModalDir === "rongru" && !item.tradeDirection)
                            ? "bg-rose-50 text-rose-800"
                            : "bg-emerald-50 text-emerald-800";
                        if (!item.tradeDirection)
                          badgeText =
                            moreBizModalDir === "rongru" ? "卖出" : "买入";
                      }

                      let title = item.bond || item.name || item.clientName;
                      let amount =
                        item.amount && !isNaN(Number(item.amount))
                          ? parseFloat(item.amount).toFixed(2)
                          : item.amount;

                      return (
                        <div
                          key={idx}
                          className="bg-white border border-gray-200 rounded-[16px] p-4 shadow-sm"
                        >
                          <div className="flex justify-between items-start mb-3 gap-2">
                            <div className="font-bold text-gray-800 text-[14px] leading-snug">
                              {title}
                            </div>
                            <span
                              className={`shrink-0 inline-block px-2.5 py-1 rounded text-[11px] font-black leading-none ${badgeColor}`}
                            >
                              {badgeText}
                            </span>
                          </div>

                          <div className="flex justify-between items-end">
                            <div className="space-y-1">
                              <div className="text-[12px] text-gray-500 font-mono">
                                {formatYYYYMMDD(item.date)}
                              </div>
                              <div className="text-[12px] text-gray-600">
                                {item.team || "业务部"} ·{" "}
                                <span className="text-gray-400">
                                  {item.person || "负责人"}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[18px] font-black text-[#0F172A] tracking-tight">
                                {amount}{" "}
                                <span className="text-[12px] font-medium text-gray-400">
                                  亿
                                </span>
                              </div>
                              {item.balance && (
                                <div className="text-[11px] text-gray-400 mt-1">
                                  余额:{" "}
                                  {parseFloat(
                                    item.balance || item.amount,
                                  ).toFixed(2)}
                                  亿
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 border-t border-[#E5E0D8] bg-white pb-safe">
                  <button
                    onClick={() => setIsMoreBizRecordsModalOpen(false)}
                    className="w-full py-3.5 bg-[#8B7355] hover:bg-[#7A6244] text-white rounded-xl font-bold text-[14px] shadow-sm active:scale-[0.98] transition-all"
                  >
                    关闭
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* BizRecordModal stub below (it was requested, replaced identical structure) */}
        <AnimatePresence>
          {bizRecordModalOpen && (
            <div className="fixed inset-0 z-[160] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm sm:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setBizRecordModalOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl w-full max-h-[85vh] flex flex-col"
              >
                <div className="p-5 border-b border-[#E5E0D8] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-extrabold text-gray-900 leading-tight">
                        历史合作记录
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center text-gray-500 bg-gray-50 flex-1">
                  已在此移动端优化版本中合并至前置模块
                </div>
                <div className="p-4 border-t border-[#E5E0D8] bg-white pb-safe">
                  <button
                    onClick={() => setBizRecordModalOpen(false)}
                    className="w-full py-3.5 bg-[#8B7355] hover:bg-[#7A6244] text-white rounded-xl font-bold text-[14px] shadow-sm active:scale-[0.98] transition-all"
                  >
                    关闭
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 浦发银行合作报告 手机预览弹窗 */}
        <AnimatePresence>
          {showPreviewModal && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-hidden animate-fadeIn">
              {/* Backdrop dismiss */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setShowPreviewModal(false)}
              />

              {/* Close Button Floating (Always Visible for clear control) */}
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="absolute top-6 right-6 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all cursor-pointer flex items-center justify-center focus:outline-none scale-110 active:scale-95 z-[250]"
                title="关闭预览"
              >
                <X size={24} />
              </button>

              {/* Hardware Phone Bezel Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 15 }}
                transition={{ type: "spring", damping: 28, stiffness: 240 }}
                className="relative bg-[#0F0F11] border-[10px] border-[#2E2E31] rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] w-full max-w-[390px] h-[92vh] max-h-[800px] flex flex-col overflow-hidden z-[210] cursor-default border-box"
              >
                {/* Report scrolling document container with increased top padding for a clean bezel inset */}
                <div className="flex-1 bg-[#FDFCF9] overflow-y-auto px-5 pt-12 pb-6 space-y-5 text-left relative scrollbar-hide">
                  
                  {/* Subtle paper background visual watermark */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none rotate-[25deg] overflow-hidden">
                    <div className="text-[36px] font-black tracking-widest text-[#8B7355] leading-none text-center">
                      华创证券 · 商业秘密
                      <br />
                      INTERNAL USE ONLY
                    </div>
                  </div>

                  {/* Document Header banner */}
                  <div className="text-center pb-4 border-b border-dashed border-gray-300">
                    <h2 className="text-base font-black text-gray-900 tracking-tight leading-tight">
                      {selectedClient?.name === "兴业银行"
                        ? "华创证券 × 兴业银行"
                        : "华创证券 × 浦发银行"}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1 font-semibold tracking-wider">
                      {selectedClient?.name === "兴业银行"
                        ? "兴业银行合作报告"
                        : "全面战略合作盘点与业务深化报告"}
                    </p>
                  </div>

                  {/* Brief metrics grid */}
                  <div className="grid grid-cols-2 gap-2.5 shrink-0">
                    <div className="bg-white rounded-xl border border-amber-200/50 p-3 text-left shadow-2xs">
                      <div className="text-[10px] text-gray-400 font-bold mb-0.5">授信总额</div>
                      <div className="text-base font-black text-[#8B7355]">
                        {selectedClient?.name === "兴业银行" ? "35.0 亿元" : "44.0 亿元"}
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        {selectedClient?.name === "兴业银行" ? "已用: 28.0 亿" : "空置: 36.5 亿"}
                      </div>
                    </div>
                    <div className="bg-white rounded-xl border border-amber-200/50 p-3 text-left shadow-2xs">
                      <div className="text-[10px] text-gray-400 font-bold mb-0.5">额度利用率</div>
                      <div className="text-base font-black text-[#B45309]">
                        {selectedClient?.name === "兴业银行" ? "80.0%" : "17.0%"}
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        {selectedClient?.name === "兴业银行" ? "空置: 7.0 亿" : "已用: 7.5 亿"}
                      </div>
                    </div>
                  </div>

                  {selectedClient?.name === "兴业银行" ? (
                    <>
                      <div className="space-y-3">
                        <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-amber-600 pl-2">
                          一、 合作情况
                        </h3>
                        <p className="text-xs leading-relaxed text-gray-600">
                          兴业银行为A级机构客户，主要业务涵盖购买债券、购买融资工具、固收业务等。
                        </p>
                        <div className="space-y-4 text-xs leading-relaxed text-gray-600">
                          <div>
                            <h4 className="font-bold text-gray-900 mb-0.5">（一）授信额度</h4>
                            <p>
                              与<strong>兴业银行及兴银理财</strong>授信额度合计 <strong>35.0 亿元</strong>，已使用 28.0 亿元，额度使用率为 <strong className="text-amber-800">80.0%</strong>，已用额度长期处于接近满量状态。
                            </p>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-0.5">（二）融入资金</h4>
                            <ul className="list-disc list-inside space-y-1 pl-1">
                              <li><strong>购买债券：</strong> 累计购买公司债券3只 3.0 亿元、次级债券1只 0.5 亿元，存续 2.0 亿元。</li>
                              <li><strong>购买融资工具：</strong> 短融 2 只 2.0 亿元、固收凭证 2 只 1.5 亿元、浮动凭证 1 只 1.0 亿元，存续 1.0 亿元。</li>
                              <li><strong>提供短期资金：</strong> 拆入日均 0.6 亿元、回购日均 2.4 亿元、借贷余额 22.0 亿元。</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-0.5">（三）运用资金</h4>
                            <ul className="list-disc list-inside space-y-1 pl-1">
                              <li><strong>账户存款：</strong> 日均存款 4 亿元，贵阳分行 7 个账户日均 3 亿元。</li>
                              <li><strong>短期理财：</strong> 兴银理财现金管理类产品 1.0 亿元；银银平台购买基金累计 14.0 亿元。</li>
                              <li><strong>固收业务：</strong> 债券买卖日均 1.7 亿元，一级买入存单债券日均 0.7 亿元。</li>
                              <li><strong>资管业务：</strong> 代销定制 0.9 亿元、产品托管 0.5 亿元，管理费收入 50.0 万元/年。</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-0.5">（四）对接人</h4>
                            <ul className="list-disc list-inside space-y-1 pl-1">
                              <li><strong>我方对接人：</strong> 资金运营部 童元珂</li>
                              <li><strong>对方对接人：</strong> 贵阳分行 赵燕、方丽</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-1">
                        <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-amber-600 pl-2">
                          二、 合作建议
                        </h3>
                        <div className="space-y-3">
                          <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-xs text-amber-900">增加授信额度</span>
                              <span className="bg-red-100 text-red-700 text-[8px] font-black px-1.5 py-0.5 rounded">优先级: 高</span>
                            </div>
                            <p className="text-[11px] text-[#5A4B3A] leading-normal">
                              当前授信额度长期处于接近满量状态，建议适时增加额度，并向债券、短融投资倾斜，适时发起对华创云信授信申请。
                            </p>
                          </div>
                          <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-xs text-amber-900">推进代销合作</span>
                              <span className="bg-amber-100 text-amber-800 text-[8px] font-black px-1.5 py-0.5 rounded">优先级: 中</span>
                            </div>
                            <p className="text-[11px] text-[#5A4B3A] leading-normal">
                              参考建行、浙商银行各60亿元左右代销合作经验，根据兴业银行客群特色推动定制资管代销业务。
                            </p>
                          </div>
                          <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-xs text-amber-900">开展委外合作</span>
                              <span className="bg-amber-100 text-amber-800 text-[8px] font-black px-1.5 py-0.5 rounded">优先级: 中</span>
                            </div>
                            <p className="text-[11px] text-[#5A4B3A] leading-normal">
                              参考贵州银行（37亿元）、平安银行（20亿元）委外合作经验，定制委外产品并优先将资管计划托管在兴业银行。
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3">
                    <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-amber-600 pl-2">
                      一、 合作情况盘点 (合作大盘审计)
                    </h3>
                    
                    <div className="space-y-4 text-xs leading-relaxed text-gray-600">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-0.5">1. 联席授信额度</h4>
                        <p>
                          华创证券获得银行授信总额 718.0 亿元。其中，同<strong>浦发银行及浦银理财</strong>授信额度共计 <strong>44.0 亿元</strong>。当前已使用 7.5 亿元，额度使用率为 <strong className="text-amber-800">17.0%</strong>，仍有可用授信空间 <strong>36.5 亿元</strong>。
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 mb-0.5">2. 资金支持详情</h4>
                        <ul className="list-disc list-inside space-y-1 pl-1">
                          <li><strong>公司债自营认购：</strong> 浦发自营累计购买 "26华创01" 债券 <strong>1.0 亿元</strong>。</li>
                          <li><strong>短期及浮动凭证：</strong> 短融 3 只共 2.1 亿元、固收凭证 2 只 1.0 亿元、浮动凭证 4 只共 3.3 亿元 (现存续 3.9 亿元)。</li>
                          <li><strong>短期流动支持：</strong> 拆入资金日均 0.9 亿元，债券回购日均 0.5 亿元，借贷余额 1.8 亿元。</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 mb-0.5">3. 其它业务协作渠道</h4>
                        <ul className="list-disc list-inside space-y-1 pl-1">
                          <li><strong>货基代销规模：</strong> 通过网银购买货币基金共 <strong>12.3 亿元</strong> (覆盖易方达、长安、德邦等多只产品)。</li>
                          <li><strong>双边固收买卖：</strong> 债券买卖日均 1.0 亿元，一级买入同业存单与债券日均 0.5 亿元。</li>
                          <li><strong>资管及产品托管：</strong> 委外投资 1 项 (0.5亿元)，产品托管 1 项 (1.7亿元)。</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 mb-0.5">4. 双方对接负责人</h4>
                        <ul className="list-disc list-inside space-y-1 pl-1">
                          <li><strong>我方对接人：</strong> 资金运营部 张绍兴</li>
                          <li><strong>对方对接人：</strong> 张寒冰</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Suggestions deep section */}
                  <div className="space-y-3 pt-1">
                    <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-amber-600 pl-2">
                      二、 下阶段深化合作建议 (大模型智能推理)
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-xs text-amber-900">💡 建议 1: 消化闲置授信额度</span>
                          <span className="bg-red-100 text-red-700 text-[8px] font-black px-1.5 py-0.5 rounded">
                            优先级: 高
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5A4B3A] leading-normal">
                          当前空置额度达 36.5 亿元。建议近期在发行短融、凭证等短期工具时，将其精准匹配倾斜浦发自营柜台，盘活联席额度。
                        </p>
                      </div>

                      <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-xs text-amber-900">💡 建议 2: 客群资管代销双向打通</span>
                          <span className="bg-amber-100 text-amber-800 text-[8px] font-black px-1.5 py-0.5 rounded">
                            优先级: 中
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5A4B3A] leading-normal">
                          深度参考建行、浙商代销总合作体量突破60亿元的标杆业绩。设计开发并代销高质量中短债等优质券商固收资管产品。
                        </p>
                      </div>

                      <div className="bg-amber-50/30 rounded-xl border border-amber-200/50 p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-xs text-amber-900">💡 建议 3: 加强一二级债券联动</span>
                          <span className="bg-amber-100 text-amber-800 text-[8px] font-black px-1.5 py-0.5 rounded">
                            优先级: 中
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5A4B3A] leading-normal">
                          浦发银行目前仅投资1次华创证券发行的公司债券。建议以此为契机，加强双方在债券一级市场的沟通对接，推动浦发银行参与公司债、次级债等品种的投资，拓展合作领域范围。
                        </p>
                      </div>
                    </div>
                  </div>
                    </>
                  )}

                  {/* Document Footer stamp */}
                  <div className="pt-4 border-t border-dashed border-gray-200 text-center space-y-2">
                    <p className="text-[9px] text-gray-400">
                      华创证券研究所与机构业务委员会 联合荣誉出品
                    </p>
                    <div className="flex justify-center items-center">
                      <span className="text-[8px] bg-amber-50 text-[#8B7355] border border-amber-200/50 px-1.5 py-0.5 rounded font-mono">
                        INTELLIGENT REPORT v2.0
                      </span>
                    </div>
                  </div>

                </div>

                {/* Simulated iPhone home physical slider strip */}
                <div className="h-5 bg-white flex items-center justify-center shrink-0 pointer-events-none pb-1 z-[101]">
                  <div className="w-28 h-1 bg-gray-300 rounded-full"></div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Chat / Search at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FAF8F5]/98 to-white/95 backdrop-blur-md border-t border-[#E5E0D8]/60 z-[40] pb-6">
        <form
          onSubmit={handleChatSubmit}
          className="w-full h-full relative"
        >
          <div className="w-full max-w-[480px] mx-auto bg-white rounded-[32px] border border-[#E5E0D8]/80 shadow-[0_8px_30px_rgba(139,115,85,0.06)] px-5 py-2.5 flex items-center gap-3 transition-all focus-within:border-[#8B7355]/50 focus-within:shadow-[0_8px_30px_rgba(139,115,85,0.12)]">
            {!chatInput && (
              <button
                type="button"
                className="text-[#8B7355] hover:text-[#7A6244] hover:scale-105 transition-all p-1.5 cursor-pointer shrink-0 bg-[#FAF8F5] rounded-full"
                title="拍照或上传"
              >
                <Camera size={22} className="stroke-[2.5]" />
              </button>
            )}

            <input
              type="text"
              placeholder="发消息或按住说话..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none py-1.5 text-[15px] font-bold text-gray-800 placeholder:text-gray-400/80"
            />

            {!chatInput ? (
              <>
                <button
                  type="button"
                  className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer"
                  title="按住说话"
                >
                  <Radio size={15} className="stroke-[2.5]" />
                </button>

                <button
                  type="submit"
                  className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer"
                  title="发送"
                >
                  <Plus size={15} className="stroke-[2.5]" />
                </button>
              </>
            ) : (
              <button
                type="submit"
                className="w-8.5 h-8.5 rounded-full bg-[#8B7355] hover:bg-[#7A6244] text-white flex items-center justify-center transition-all hover:scale-105 shrink-0 cursor-pointer shadow-[0_4px_12px_rgba(139,115,85,0.25)]"
                title="发送"
              >
                <ArrowUp size={16} className="stroke-[3]" />
              </button>
            )}
          </div>
        </form>
      </div>
  </motion.div>
  );
};

// Simple utility alert triangle icon
const AlertTriangle = ({ className, ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
