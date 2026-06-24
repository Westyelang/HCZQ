import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft, Activity, Camera, Radio, Plus, ArrowUp, Sparkles,
  Eye, Download, X,
} from "lucide-react";
import { downloadFile } from "../utils/download";

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  suggestions?: string[];
  expandedChips?: string[];
  showReportActions?: boolean;
}

interface BusinessAnalysisPageProps {
  onBack: () => void;
  onTaskSelect?: (task: any) => void;
}

const AI_RESPONSES: Record<string, { content: string; suggestions: string[]; showReportActions?: boolean }> = {
  "经纪业务目前的经营情况": {
    content:
      "截至目前经纪业务收入1.55亿元，同比增加0.44亿元，增幅39.24%。主要因市场交易活跃度提升带动经纪业务收入同比增长。",
    suggestions: ["代理买卖业务", "代销金融产品业务"],
  },
  "截至目前，债券投资业务的经营情况": {
    content:
      "截至目前，债券投资配资70.61亿元（上年同期为66.3亿元），实现收益2.20亿元，同比增加1.09亿元，增幅97.85%，年化收益率为11.40%（上年同期为6.79%）。其中，实现自营收益1.51亿元，上年同期为0.04亿元，年化收益率为8.19%。",
    suggestions: ["固定收益部", "投资交易部"],
  },
  "生成经营分析报告": {
    content:
      "一季度，公司依托债市红利带动固收自营大幅增收，经纪、代销、机构分仓业务同步增长，整体支出增速远低于收入，净利润实现大幅跃升，固定费用压降取得阶段性成效。但经营短板突出：盈利高度依赖固收单一业务，权益、投行板块持续亏损拖累整体ROE；营收、净利润行业排名靠后，异地分支机构大面积亏损，业务多元化不足。\n\n展望二季度及全年，公司将坚持「稳中求进」工作基调，以数字化AI转型为抓手，稳固固收核心优势，修复权益投资稳定性，补齐投行创收短板，持续压降低效网点成本，均衡业务收入结构，稳步缩小与行业平均盈利差距，全力冲刺2026全年营收31亿元、净利润5.5亿元预算目标。",
    showReportActions: true,
  },
};

const CHIP_RESPONSES: Record<string, string> = {
  "代理买卖业务":
    "代理买卖净收入1.23亿元，同比增加0.28亿元，增幅28.81%。主要因公司股基成交量6,116.42亿元，同比增长65.64%，平均佣金率万分之2.98，同比下降20.5%。",
  "代销金融产品业务":
    "代销金融产品收入0.29亿元，同比增加0.15亿元，增幅为109.47%。主要是代销基金业务收入持续增长。",
  "固定收益部":
    "固定收益部配资40.50亿元，实现收益1.42亿元，同比增加0.57亿元，增幅66.00%。其中实现自营投资收益1.15亿元，同比增长415.08%，年化收益率10.52%；撮合收入0.28亿元，同比下降56.57%。",
  "投资交易部":
    "投资交易部配资26.50亿元，实现收益0.76亿元，同比增加0.52亿元，增幅207.35%。其中实现自营投资收益0.36亿元，年化收益率4.78%，上年同期亏损0.18亿元；撮合收入0.40亿元，同比下降4.55%。",
};

export const BusinessAnalysisPage: React.FC<BusinessAnalysisPageProps> = ({
  onBack,
  onTaskSelect,
}) => {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const handleQuickReport = () => {
    setChatInput("");
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: "生成经营分析报告",
    };
    const aiData = AI_RESPONSES["生成经营分析报告"];
    const aiMsg: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      role: "ai",
      content: aiData.content,
      showReportActions: true,
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    scrollToBottom();
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatInput("");

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };

    const response = AI_RESPONSES[text];
    if (response) {
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now() + 1}`,
        role: "ai",
        content: response.content,
        suggestions: response.suggestions,
        showReportActions: response.showReportActions || false,
      };
      setMessages((prev) => [...prev, userMsg, aiMsg]);
    } else {
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now() + 1}`,
        role: "ai",
        content: "正在为您分析相关数据，请稍候...",
      };
      setMessages((prev) => [...prev, userMsg, aiMsg]);
    }
    scrollToBottom();
  };

  const handleChipClick = (msgId: string, chip: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== msgId) return msg;
        const current = msg.expandedChips || [];
        if (current.includes(chip)) return msg;
        return { ...msg, expandedChips: [...current, chip] };
      }),
    );
    scrollToBottom();
  };

  const handleDownloadReport = () => {
    downloadFile("华创证券经营分析报告.pdf");
  };

  return (
    <motion.div
      key="business_analysis"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col flex-1 min-h-0 w-full mx-auto overflow-hidden"
    >
      {/* Header */}
      <div className="shrink-0 px-4 pt-7 flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 bg-white rounded-xl shadow-sm border border-gold/10 hover:border-gold hover:text-gold transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <div>
            <h2 className="text-[18px] font-extrabold text-[#333]">经营分析</h2>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide px-4 pb-24">
        {/* 今日关注 Card */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="w-full bg-gradient-to-b from-white to-[#FDFCF9]/40 rounded-[24px] border border-[#E5E0D8]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-3 pb-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                  <Activity size={18} className="stroke-[2.5]" />
                </div>
                <h3 className="font-black text-[20px] text-[#333] leading-tight">今日关注</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#2563eb] text-white flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5">1</span>
                  <p className="text-[14px] text-[#475569] leading-relaxed font-medium">
                    债券业务日收益<span className="font-bold text-red-500 text-[15px]">500万</span>，环比<span className="font-bold text-red-500">+5.6%</span>，但权益投资业务日收益亏损<span className="font-bold text-green-600 text-[15px]">320万</span>，环比下降<span className="font-bold text-green-600">8.7%</span>，建议重点关注权益仓位及市场波动风险。
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#2563eb] text-white flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5">2</span>
                  <p className="text-[14px] text-[#475569] leading-relaxed font-medium">
                    昨日自营资金净流入<span className="font-bold text-black text-[15px]">XX亿</span>，主要来自债券交易；两融账户资金净流出<span className="font-bold text-green-600 text-[15px]">X万元</span>，需关注客户平仓风险。截止昨日，可用资金余额<span className="font-bold text-black text-[15px]">X亿</span>。
                  </p>
                </div>
              </div>
              <div className="text-center mt-5 mb-3">
                <span className="text-[12px] text-[#8B7355] font-bold tracking-wide">截至今日</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-2xl p-3 border border-[#E5E0D8]/60 flex flex-col items-center text-center">
                  <span className="text-[11px] text-[#8B7355] font-medium mb-1.5">营业收入</span>
                  <span className="text-[18px] font-black text-black leading-none mb-1">6.19亿</span>
                  <span className="text-[11px] text-red-500 font-bold">同比+0.94亿 ↑17.90%</span>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-[#E5E0D8]/60 flex flex-col items-center text-center">
                  <span className="text-[11px] text-[#8B7355] font-medium mb-1.5">营业支出</span>
                  <span className="text-[18px] font-black text-black leading-none mb-1">4.74亿</span>
                  <span className="text-[11px] text-red-500 font-bold">同比+0.01亿 ↑0.21%</span>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-[#E5E0D8]/60 flex flex-col items-center text-center">
                  <span className="text-[11px] text-[#8B7355] font-medium mb-1.5">净利润</span>
                  <span className="text-[18px] font-black text-black leading-none mb-1">1.08亿</span>
                  <span className="text-[11px] text-red-500 font-bold">同比+0.69亿 ↑175.55%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Chat Messages */}
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`mt-3 ${msg.role === "user" ? "flex justify-end" : ""}`}
            >
              {msg.role === "user" ? (
                <div className="max-w-[80%] bg-[#2563eb] text-white rounded-2xl rounded-br-md px-4 py-2.5">
                  <p className="text-[14px] font-medium">{msg.content}</p>
                </div>
              ) : (
                <div className="w-full">
                  <div className="flex items-start gap-2 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-[#8B7355]/10 text-[#8B7355] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles size={13} className="stroke-[2]" />
                    </div>
                    <span className="text-[11px] text-[#8B7355] font-bold">AI 分析</span>
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-sm border border-[#E5E0D8]/60 p-4 shadow-sm">
                    <p className="text-[14px] text-[#475569] leading-relaxed font-medium whitespace-pre-line">
                      {msg.content}
                    </p>

                    {/* Expanded content from chip clicks */}
                    {msg.expandedChips && msg.expandedChips.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#E5E0D8]/40 space-y-3">
                        {msg.expandedChips.map((chip) => (
                          <motion.div key={chip} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                            <span className="inline-block text-[11px] text-[#8B7355] font-bold bg-[#FAF8F5] px-2 py-0.5 rounded-full mb-2">{chip}</span>
                            <p className="text-[14px] text-[#475569] leading-relaxed font-medium mt-2">{CHIP_RESPONSES[chip]}</p>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* Report Action Buttons */}
                    {msg.showReportActions && (
                      <div className="mt-4 pt-4 border-t border-[#E5E0D8]/40">
                        <div className="flex items-center gap-2.5 w-full">
                          <button
                            type="button"
                            onClick={() => setShowPreviewModal(true)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-amber-50/60 text-[#8B7355] border border-amber-200/80 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95"
                          >
                            <Eye size={13} className="text-[#8B7355]" />
                            <span>在线预览</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleDownloadReport}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#8B7355] hover:bg-[#705B43] text-white py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95"
                          >
                            <Download size={13} />
                            <span>下载报告</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Suggestion Chips */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[#E5E0D8]/40">
                        {msg.suggestions.map((chip) => {
                          const isExpanded = (msg.expandedChips || []).includes(chip);
                          return (
                            <button
                              key={chip}
                              onClick={() => handleChipClick(msg.id, chip)}
                              disabled={isExpanded}
                              className={`px-3 py-1.5 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                                isExpanded
                                  ? "bg-[#8B7355]/15 text-[#8B7355] cursor-default"
                                  : "bg-[#FAF8F5] text-[#8B7355] border border-[#8B7355]/20 hover:bg-[#8B7355]/10 hover:border-[#8B7355]/40"
                              }`}
                            >
                              {chip}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      {/* Sticky Chat / Search at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FAF8F5]/98 to-white/95 backdrop-blur-md border-t border-[#E5E0D8]/60 z-[40] pb-6">
        {/* Quick Report Bubble */}
        {messages.length === 0 && (
          <div className="absolute -top-11 left-4">
            <button
              onClick={handleQuickReport}
              className="px-3.5 py-2 bg-[#8B7355] text-white rounded-2xl rounded-bl-sm text-[13px] font-bold shadow-lg hover:bg-[#7A6244] transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
            >
              <Sparkles size={14} />
              生成经营分析报告
            </button>
          </div>
        )}

        <form onSubmit={handleChatSubmit} className="w-full h-full relative">
          <div className="w-full max-w-[480px] mx-auto bg-white rounded-[32px] border border-[#E5E0D8]/80 shadow-[0_8px_30px_rgba(139,115,85,0.06)] px-5 py-2.5 flex items-center gap-3 transition-all focus-within:border-[#8B7355]/50 focus-within:shadow-[0_8px_30px_rgba(139,115,85,0.12)]">
            {!chatInput && (
              <button type="button" className="text-[#8B7355] hover:text-[#7A6244] hover:scale-105 transition-all p-1.5 cursor-pointer shrink-0 bg-[#FAF8F5] rounded-full" title="拍照或上传">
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
                <button type="button" className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer" title="按住说话">
                  <Radio size={15} className="stroke-[2.5]" />
                </button>
                <button type="submit" className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer" title="发送">
                  <Plus size={15} className="stroke-[2.5]" />
                </button>
              </>
            ) : (
              <button type="submit" className="w-8.5 h-8.5 rounded-full bg-[#8B7355] hover:bg-[#7A6244] text-white flex items-center justify-center transition-all hover:scale-105 shrink-0 cursor-pointer shadow-[0_4px_12px_rgba(139,115,85,0.25)]" title="发送">
                <ArrowUp size={16} className="stroke-[3]" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Report Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 cursor-pointer"
              onClick={() => setShowPreviewModal(false)}
            />
            <button
              type="button"
              onClick={() => setShowPreviewModal(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all cursor-pointer flex items-center justify-center active:scale-95 z-[250]"
              title="关闭预览"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="relative bg-[#0F0F11] border-[10px] border-[#2E2E31] rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] w-full max-w-[390px] h-[92vh] max-h-[800px] flex flex-col overflow-hidden z-[210] cursor-default"
            >
              <div className="flex-1 bg-[#FDFCF9] overflow-y-auto px-5 pt-12 pb-6 space-y-5 text-left relative scrollbar-hide">
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none rotate-[25deg] overflow-hidden">
                  <div className="text-[36px] font-black tracking-widest text-[#8B7355] leading-none text-center">
                    华创证券 · 商业秘密<br />INTERNAL USE ONLY
                  </div>
                </div>
                <div className="text-center pb-4 border-b border-dashed border-gray-300">
                  <h2 className="text-base font-black text-gray-900 tracking-tight leading-tight">华创证券经营分析报告</h2>
                  <p className="text-xs text-gray-500 mt-1 font-semibold">报告期：2026年1月1日 — 2026年3月31日</p>
                  <p className="text-[10px] text-gray-400 mt-1">基于华创·自动驾驶大模型经营分析原子模型自动生成</p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-2.5 shrink-0">
                  <div className="bg-white rounded-xl border border-[#E5E0D8]/60 p-3 text-center">
                    <div className="text-[10px] text-[#8B7355] font-bold">营业收入</div>
                    <div className="text-base font-black text-gray-900">6.19亿</div>
                    <div className="text-[10px] text-red-500 font-bold">↑17.90%</div>
                  </div>
                  <div className="bg-white rounded-xl border border-[#E5E0D8]/60 p-3 text-center">
                    <div className="text-[10px] text-[#8B7355] font-bold">营业支出</div>
                    <div className="text-base font-black text-gray-900">4.74亿</div>
                    <div className="text-[10px] text-red-500 font-bold">↑0.21%</div>
                  </div>
                  <div className="bg-white rounded-xl border border-[#E5E0D8]/60 p-3 text-center">
                    <div className="text-[10px] text-[#8B7355] font-bold">净利润</div>
                    <div className="text-base font-black text-gray-900">1.08亿</div>
                    <div className="text-[10px] text-red-500 font-bold">↑175.55%</div>
                  </div>
                </div>

                {/* Report Content */}
                <div className="space-y-3 text-xs leading-relaxed text-gray-700">
                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">一、业绩概览</h3>
                  <p>公司实现营业收入6.19亿元，同比增长17.90%；实现归母净利润1.08亿元，同比增长175.55%；无环比数据不填写环比。</p>
                  <p>从收入结构来看，自营资本类业务贡献最大，总收益3.12亿元，占总营收50.40%；经纪业务收入1.23亿元，同比增长28.81%；资管业务收入0.14亿元，同比增长7.87%；投行业务收入0.29亿元，同比大幅下滑46.82%，承销规模收缩拖累收入确认。</p>
                  <p><strong>核心结论：</strong>公司营收、净利润同步大幅增长，固收自营业务成为核心增长引擎，但投行业务大幅下滑、权益与另类投资亏损，业务结构不均衡，盈利效率低于行业平均。</p>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">二、各业务线经营分析</h3>

                  <h4 className="font-bold text-gray-900">（一）经纪业务</h4>
                  <p>本季度经纪业务实现收入1.23亿元，同比增长28.81%。股基交易额市占率为0.43%，同比下降1.38个百分点。托管证券市值1661.61亿元，同比增长23.1%；两融期末配资规模77.88亿元，同比增长13.53%。综合佣金率降至万分之2.98，同比下降20.5%。</p>
                  <p className="text-[#8B7355] font-medium">行动建议：加快推动投顾服务体系建设，提升高净值客户粘性；优化线上获客转化漏斗。</p>

                  <h4 className="font-bold text-gray-900">（二）资产管理业务</h4>
                  <p>本季度资管业务实现收入0.14亿元，同比增长7.87%。期末管理资产规模（AUM）达到492.37亿元。</p>
                  <p className="text-[#8B7355] font-medium">行动建议：持续发力"固收+"产品线，强化权益投资能力建设；加快公募化转型。</p>

                  <h4 className="font-bold text-gray-900">（三）投资银行业务</h4>
                  <p>本季度投行业务实现收入0.29亿元，同比下降46.82%。完成股权定增融资项目2个，承销金额3.59亿元；完成债权主承项目12个，承销金额34.18亿元。</p>
                  <p className="text-[#8B7355] font-medium">行动建议：重点深挖省内科创、绿色、城投企业融资需求，补充中长期债券项目储备。</p>

                  <h4 className="font-bold text-gray-900">（四）自营业务</h4>
                  <p>本季度资本类自营综合收益3.12亿元，综合收益率5.90%，同比提升0.84pct。权益自营股票+另类投资年化收益率分别为-0.06%、-0.29%；固收自营债券投资年化收益率11.40%。</p>
                  <p className="text-[#8B7355] font-medium">行动建议：建立标准化止盈止损机制控制权益仓位波动风险；加大FICC、做市业务布局。</p>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">三、成本与效率分析</h3>
                  <p>本季度公司总成本4.74亿元，同比增长0.21%，成本收入比为77%，较去年同期90%下降13个百分点。人力成本3.47亿元；销售费用0.41亿元；固定费用0.75亿元，同比下降21.78%；IT投入0.81亿元，IT投入收入比13.2%。</p>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">四、行业对标分析</h3>
                  <p>盈利能力：公司ROE为0.67%，行业均值1.70%。规模体量：公司营业收入6.19亿元，行业排名47位；净利润1.08亿元，排名68位。竞争优势：公司在贵州本地经纪、机构分仓代销业务具备区域优势。</p>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">五、风险提示与预警</h3>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    <li><strong>市场风险：</strong>权益投资波段操作踏空行情，股票、另类投资合计亏损0.03亿元。</li>
                    <li><strong>信用风险：</strong>两融规模持续扩张，需持续监控客户维持担保比例。</li>
                    <li><strong>合规风险：</strong>无当期合规事件数据；常态化开展全员合规培训。</li>
                    <li><strong>操作风险：</strong>IT投入占收入比远超行业均值，需推进核心交易系统稳定运维。</li>
                  </ul>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">六、战略落地进展</h3>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    <li>数字化转型：AI智能体、投研系统处于落地推进阶段；</li>
                    <li>客户分层运营：财富买方投顾体系搭建中；</li>
                    <li>产品线拓展：资管"固收+"、投行绿色/科创债产品储备推进；</li>
                    <li>人才队伍建设：固收、研究所团队盈利稳定。</li>
                  </ul>

                  <h3 className="font-extrabold text-xs text-gray-900 border-l-[3px] border-[#8B7355] pl-2">七、下阶段重点工作</h3>
                  <ol className="list-decimal list-inside space-y-1 pl-1">
                    <li>稳住经纪业务基本盘。加大投顾服务投入，提升客户留存率和活跃度。</li>
                    <li>加快投行业务项目落地。深挖贵州本地产业、城投客户。</li>
                    <li>控制自营业务风险敞口。规范权益交易止盈止损机制。</li>
                    <li>深化成本管控。持续压降非必要固定开支。</li>
                    <li>推进数字化战略落地。加快各业务智能体上线。</li>
                  </ol>
                </div>

                <div className="pt-4 pb-2 text-center border-t border-gray-200">
                  <span className="text-[11px] text-gray-400 font-medium">华创证券 · 2026年6月 | 商业秘密 · INTERNAL USE ONLY</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
