import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  Building,
  Landmark,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const monthlyRevenue = [
  { month: "1月", 营收: 12.8, 成本: 8.2 },
  { month: "2月", 营收: 11.5, 成本: 7.6 },
  { month: "3月", 营收: 15.2, 成本: 9.1 },
  { month: "4月", 营收: 14.0, 成本: 8.8 },
  { month: "5月", 营收: 16.8, 成本: 10.2 },
  { month: "6月", 营收: 18.5, 成本: 11.0 },
];

const businessSegments = [
  { name: "投资银行", value: 35, color: "#c9a96e", 营收: 6.48, 同比: "+12.5%" },
  { name: "资产管理", value: 28, color: "#8B7355", 营收: 5.18, 同比: "+8.3%" },
  { name: "自营投资", value: 22, color: "#a08b6e", 营收: 4.07, 同比: "-2.1%" },
  { name: "经纪业务", value: 15, color: "#d4b886", 营收: 2.78, 同比: "+5.6%" },
];

const kpiData = [
  {
    label: "总营收",
    value: "18.50",
    unit: "亿元",
    trend: "up",
    rate: "+15.3%",
    sub: "较上月",
  },
  {
    label: "净利润",
    value: "5.62",
    unit: "亿元",
    trend: "up",
    rate: "+18.7%",
    sub: "较上月",
  },
  {
    label: "总资产",
    value: "526.80",
    unit: "亿元",
    trend: "up",
    rate: "+2.1%",
    sub: "较年初",
  },
  {
    label: "ROE",
    value: "8.6",
    unit: "%",
    trend: "up",
    rate: "+0.8%",
    sub: "较上季度",
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-lg border border-[#E5E0D8]/60">
        <p className="text-[12px] font-bold text-gray-700 mb-2">{label}</p>
        {payload.map((entry: any, idx: number) => (
          <p
            key={idx}
            className="text-[12px] font-semibold flex items-center gap-2"
            style={{ color: entry.color }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name}: {entry.value} 亿元
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const BusinessAnalysisPage: React.FC<{
  onBack: () => void;
}> = ({ onBack }) => {
  const [selectedSegment, setSelectedSegment] = useState<number | null>(null);

  return (
    <motion.div
      key="business_analysis"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full mx-auto px-4 pt-7 mb-32 min-w-0"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-1">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="relative z-10 p-2.5 bg-white rounded-xl shadow-sm border border-gold/10 hover:border-gold hover:text-gold transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <div>
            <h2 className="text-[18px] font-extrabold flex items-center gap-4 text-[#333]">
              经营分析
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-gray-400 bg-white/80 px-3 py-1.5 rounded-lg border border-gray-200/60">
            2026年H1
          </span>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {kpiData.map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="bg-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-[#E5E0D8]/60 hover:border-gold/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12px] font-bold text-gray-500 tracking-tight">
                {kpi.label}
              </span>
              <div
                className={`p-1.5 rounded-lg ${
                  kpi.trend === "up" ? "bg-emerald-50" : "bg-red-50"
                }`}
              >
                {kpi.trend === "up" ? (
                  <TrendingUp size={14} className="text-emerald-500" />
                ) : (
                  <TrendingDown size={14} className="text-red-500" />
                )}
              </div>
            </div>
            <div className="flex items-baseline gap-0.5 mb-0.5">
              <span className="text-[26px] font-black text-[#333] tracking-tight">
                {kpi.value}
              </span>
              <span className="text-[11px] font-bold text-gray-400">
                {kpi.unit}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className={`text-[11px] font-bold ${
                  kpi.rate.startsWith("+")
                    ? "text-emerald-600"
                    : "text-red-500"
                }`}
              >
                {kpi.rate}
              </span>
              <span className="text-[10px] text-gray-400">{kpi.sub}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-[#E5E0D8]/60 mb-4"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <LineChart size={16} className="text-gold" />
            <span className="text-[14px] font-bold text-[#333]">
              营收趋势
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gold" />
              <span className="text-[10px] font-semibold text-gray-500">营收</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              <span className="text-[10px] font-semibold text-gray-500">成本</span>
            </div>
          </div>
        </div>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9a96e" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#c9a96e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fcd34d" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#fcd34d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ede8" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#999" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#999" }}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="营收"
                stroke="#c9a96e"
                strokeWidth={2.5}
                fill="url(#revenueGrad)"
              />
              <Area
                type="monotone"
                dataKey="成本"
                stroke="#fcd34d"
                strokeWidth={2}
                fill="url(#costGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Business Segment Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-[#E5E0D8]/60 mb-4"
      >
        <div className="flex items-center gap-2 mb-4">
          <PieChart size={16} className="text-gold" />
          <span className="text-[14px] font-bold text-[#333]">业务板块</span>
        </div>

        {/* Segments */}
        <div className="space-y-3">
          {businessSegments.map((seg, idx) => (
            <div
              key={seg.name}
              onClick={() =>
                setSelectedSegment(selectedSegment === idx ? null : idx)
              }
              className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                selectedSegment === idx
                  ? "border-gold/30 bg-gold/5"
                  : "border-transparent hover:border-gray-200/80 hover:bg-gray-50/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full border-2"
                    style={{ borderColor: seg.color }}
                  />
                  <span className="text-[13px] font-bold text-gray-800">
                    {seg.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-black text-[#333]">
                    {seg.营收}
                    <span className="text-[10px] font-bold text-gray-400 ml-0.5">
                      亿元
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-bold flex items-center ${
                      seg.同比.startsWith("+")
                        ? "text-emerald-600"
                        : "text-red-500"
                    }`}
                  >
                    {seg.同比.startsWith("+") ? (
                      <ArrowUpRight size={12} className="mr-0.5" />
                    ) : (
                      <ArrowDownRight size={12} className="mr-0.5" />
                    )}
                    {seg.同比}
                  </span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${seg.value}%`,
                    backgroundColor: seg.color,
                  }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-gray-400">收入占比</span>
                <span className="text-[10px] font-bold text-gray-500">
                  {seg.value}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom section - Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-gold/5 to-transparent rounded-[20px] p-4 border border-gold/15"
      >
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 size={16} className="text-gold" />
          <span className="text-[14px] font-bold text-[#333]">快速查看</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "详细报表", icon: LineChart, desc: "查看完整财务报表" },
            { label: "同业对标", icon: Building, desc: "与同业对比分析" },
            { label: "预算管控", icon: Landmark, desc: "预算执行进度" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white/80 rounded-xl p-3 border border-[#E5E0D8]/60 hover:border-gold/20 hover:bg-white transition-all duration-200 cursor-pointer text-center"
            >
              <item.icon size={18} className="text-gold mx-auto mb-1.5" />
              <span className="text-[11px] font-bold text-gray-700 block">
                {item.label}
              </span>
              <span className="text-[9px] text-gray-400 mt-0.5 block leading-tight">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
