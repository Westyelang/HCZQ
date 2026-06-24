import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Search,
  Plus,
  Clock,
  X,
  Activity,
  CheckCircle,
  Users,
  User,
  Zap,
  Briefcase,
  AlertCircle,
  Camera,
  Radio,
  ArrowUp,
  Target,
  FileWarning,
} from "lucide-react";
import { initialEmployees, type EmployeeData } from "../components/NameAvatar";
import { detailedAbnormalAlerts } from "../data/mockData";
import { AbnormalSwipeCard } from "../components/risk-alerts/AbnormalSwipeCard";
import { StatusCountGrid, type StatusFilter } from "../components/risk-alerts/StatusCountGrid";
import { SwipeCarousel } from "../components/risk-alerts/SwipeCarousel";
import {
  countBusinessAlertStatuses,
  countEmployeeStatuses,
  getEmployeeAlertLevel,
  getEmployeeStatusLabel,
} from "../utils/riskAlerts";
import type { AlertLevel } from "../utils/alertLevelStyles";

const opportunityProjectData = [
  {
    level: "high",
    title: "同业承销遇阻，可竞标包销份额再分销",
    desc: "外部同业某大型信用债主承销商近期认购缺口较大，有意放宽18-20BP进行分销。我司信用交易部可折价接盘，通过自有高净值渠道溢价销售，预估套利空间300万元。",
  },
];

const expenseBudgetAlerts = [
  {
    level: "high",
    title: "投行一部与固收部业务开拓费耗占达92%",
    desc: "截至本月中旬，投行一部及固定收益部累计业务公关及行政招待类开支已见底，提前超额预警极其严重。建议立即调整审批流并启动季度降额调控方案。",
  },
  {
    level: "medium",
    title: "深圳分中心职场租约超原经营预算12%",
    desc: "深圳分中心近期完成职场续期谈判，租金和管理费平均调涨幅度达7%，整体超出期初全口径行政预算12.5万元，财务云提请启动跨区域预算调配会商。",
  },
];

const expenseComplianceAnomalies = [
  {
    level: "high",
    title: "多笔单人单日异地差旅和接待限额拦截",
    desc: "BIP智能审查引擎监控发现：近期部分在审IPO项目组组员存在单日餐旅与出车报销发票连续多日超出2500元之异常趋势，已拦截并退回发起质询流程。",
  },
  {
    level: "medium",
    title: "地方营业部线下合同款项缺少前置预算流",
    desc: "华东某非核心营业部合同报销流未经事前会签流直寄财务支付，系统前置风控规则识别缺失，已驳回要求按合规流程方案补充签署确认。",
  },
];

const expenseCostReductions = [
  {
    level: "high",
    title: "撤销非核心省份闲置职场置换共享办公",
    desc: "针对二线城市不驻点及微型业务联络处拟全面裁撤租约契约，全面接手共享弹性网点，预计下半年租金直接性缩减45%，核减开支32万元。",
  },
  {
    level: "medium",
    title: "商旅直采无票报支付计划推进减支10%",
    desc: "通过整合大型商旅直连与结算直管对公代付服务，免除员工报销垫支贴票等隐形成本，经智能系统估算，预计年均差旅行政损耗核降10.5%。",
  },
];

const RiskItem = ({
  level,
  title,
  desc,
  isOpportunity,
  onClick,
}: {
  key?: any;
  level: string;
  title: string;
  desc: string;
  isOpportunity?: boolean;
  onClick?: () => void;
}) => {
  const isHigh = level === "high";
  return (
    <div
      onClick={onClick}
      className="group flex gap-4 -mx-3 rounded-xl hover:bg-gray-50/80 transition-colors cursor-pointer"
    >
      <div
        className={`mt-1 shrink-0 w-2 h-2 rounded-full border-[1.5px] ${
          isOpportunity
            ? isHigh
              ? "bg-green-500 border-green-200"
              : "bg-sky-400 border-sky-100"
            : isHigh
              ? "bg-red-500 border-red-200 shadow-[0_0_6px_rgba(239,68,68,0.4)]"
              : "bg-orange-400 border-orange-100"
        }`}
      ></div>
      <div>
        <div className="text-[13px] font-bold text-gray-800 mb-1 group-hover:text-gold transition-colors leading-tight">
          {title}
          <span
            className={`ml-1.5 inline-block text-[9px] px-4.5 py-4.5 rounded-[4px] font-bold tracking-tight transform -translate-y-[1px] ${
              isOpportunity
                ? isHigh
                  ? "bg-green-50 text-green-700 border border-green-200/50"
                  : "bg-sky-50 text-sky-700 border border-sky-200/50"
                : isHigh
                  ? "bg-[#FFF1F0] text-[#E0282E] border border-[#FFA39E]/50"
                  : "bg-[#FFFBE6] text-[#D48806] border border-[#FFE58F]/50"
            }`}
          >
            {isOpportunity
              ? isHigh
                ? "高潜力"
                : "中潜在"
              : isHigh
                ? "高优先级"
                : "中优先级"}
          </span>
        </div>
        <div className="text-[12px] text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
          {desc}
        </div>
      </div>
    </div>
  );
};

const RiskCard = ({
  title,
  icon: Icon,
  data,
  isOpportunity,
  onTaskSelect,
}: {
  title: string;
  icon: any;
  data: any[];
  isOpportunity?: boolean;
  onTaskSelect?: (task: any) => void;
}) => (
  <div
    className={`bg-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border ${isOpportunity ? "border-emerald-500/10 hover:border-emerald-500/30" : "border-gold/15"} h-full flex flex-col transition-all duration-300`}
  >
    <h4 className="text-[13px] font-bold text-[#333] mb-3 flex items-center gap-4 border-b border-gray-100/60 pb-3 tracking-tight">
      <Icon
        size={16}
        className={isOpportunity ? "text-emerald-500" : "text-gold"}
      />
      {title}
    </h4>
    <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-hide">
      {data.length > 0 ? (
        data.map((item, idx) => (
          <RiskItem
            key={idx}
            level={item.level}
            title={item.title}
            desc={item.desc}
            isOpportunity={isOpportunity}
            onClick={() => {
              if (onTaskSelect) {
                onTaskSelect({
                  id: item.id || `${title}-${idx}`,
                  title: item.title,
                  desc: item.desc,
                  updateStr: "刚刚",
                  type: isOpportunity ? "机会与降本" : "风险与合规",
                  decisionRequired: isOpportunity
                    ? "【经营决策与部署建议】推荐执行举措："
                    : "【合规预警响应与纠偏】请启动应对预案：",
                });
              }
            }}
          />
        ))
      ) : (
        <div className="text-gray-400 text-xs text-center py-4">暂无数据</div>
      )}
    </div>
  </div>
);

export const RiskAlertsPage: React.FC<{
  onBack: () => void;
  onTaskSelect?: (task: any) => void;
}> = ({ onBack, onTaskSelect }) => {
  const [activeSegment, setActiveSegment] = useState<"investment" | "business">(
    "investment",
  );
  const [abnormalCategory, setAbnormalCategory] = useState<
    "业务行为" | "费用行为"
  >("业务行为");
  const [selectedOpportunity, setSelectedOpportunity] = useState<
    "margin" | "asset" | "ib" | null
  >(null);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeData | null>(null);
  const [selectedTaskAlert, setSelectedTaskAlert] = useState<any>(null);

  const businessScrollRef = useRef<HTMLDivElement>(null);
  const expenseScrollRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right",
  ) => {
    if (ref.current) {
      const scrollAmount = 300;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleTaskSelect = (task: any) => {
    setSelectedTaskAlert(task);
    if (onTaskSelect) {
      onTaskSelect(task);
    }
  };

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("全部");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleStatusFilter = (filter: Exclude<StatusFilter, "全部">) => {
    setStatusFilter((current) => (current === filter ? "全部" : filter));
  };

  const filteredAlerts = detailedAbnormalAlerts.filter((item) => {
    if (statusFilter === "今日新增" && item.dueStr !== "待处理") return false;
    if (statusFilter === "处理中" && item.dueStr !== "处理中") return false;
    if (statusFilter === "已处理" && item.dueStr !== "已处理") return false;
    return true;
  });

  const filteredEmps = initialEmployees.filter((emp) => {
    if (statusFilter === "今日新增" && emp.status !== "pending") return false;
    if (
      statusFilter === "处理中" &&
      emp.status !== "interviewed" &&
      emp.status !== "suspended"
    ) {
      return false;
    }
    if (statusFilter === "已处理" && emp.status !== "resolved") return false;
    return true;
  });

  const businessStatusCounts = countBusinessAlertStatuses(
    detailedAbnormalAlerts,
  );
  const expenseStatusCounts = countEmployeeStatuses(initialEmployees);

  return (
    <motion.div
      key="risk_alerts"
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
              异常提醒
            </h2>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeSegment === "investment" ? (
          <motion.div
            key="investment_content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {/* Merged Block: 异常提醒 */}
            <div className="flex flex-col space-y-4 bg-white/60 p-4 rounded-[32px] border border-gold/20 shadow-[0_8px_40px_rgba(239,68,68,0.02)] min-w-0">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 shrink-0 gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5 bg-gray-50/80 p-1 rounded-[16px] border border-[#E5E0D8]/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
                    <button
                      onClick={() => {
                        setAbnormalCategory("业务行为");
                        setStatusFilter("全部");
                      }}
                      className={`px-4 py-2 text-[13px] font-bold rounded-[12px] transition-all duration-300 cursor-pointer ${
                        abnormalCategory === "业务行为"
                          ? "bg-[#8B7355]/10 text-[#8B7355] border border-[#8B7355]/20 shadow-none"
                          : "text-gray-500 hover:text-gray-900 border border-transparent"
                      }`}
                    >
                      业务行为
                    </button>
                    <button
                      onClick={() => {
                        setAbnormalCategory("费用行为");
                        setStatusFilter("全部");
                      }}
                      className={`px-4 py-2 text-[13px] font-bold rounded-[12px] transition-all duration-300 cursor-pointer ${
                        abnormalCategory === "费用行为"
                          ? "bg-[#8B7355]/10 text-[#8B7355] border border-[#8B7355]/20 shadow-none"
                          : "text-gray-500 hover:text-gray-900 border border-transparent"
                      }`}
                    >
                      费用行为
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setStatusFilter("全部")}
                  className={`text-[12px] font-bold px-4 py-2 rounded-xl border transition-all duration-300 cursor-pointer ${
                    statusFilter === "全部"
                      ? "bg-[#8B7355]/10 text-[#8B7355] border-[#8B7355]/30 shadow-none"
                      : "bg-transparent text-gray-650 border border-gray-200/80 hover:bg-gray-50/50 hover:text-gray-900 shadow-none"
                  }`}
                >
                  全部异常
                </button>
              </div>

              {abnormalCategory === "业务行为" && (
                <>
                  <StatusCountGrid
                    statusFilter={statusFilter}
                    onToggleFilter={toggleStatusFilter}
                    counts={businessStatusCounts}
                  />

                  <SwipeCarousel
                    scrollRef={businessScrollRef}
                    itemCount={filteredAlerts.length}
                    onScroll={(direction) =>
                      scrollContainer(businessScrollRef, direction)
                    }
                  >
                    {filteredAlerts.length > 0 ? (
                      filteredAlerts.map((item) => (
                        <AbnormalSwipeCard
                          key={item.id}
                          title={item.title}
                          subtitle={item.category}
                          desc={item.desc}
                          statusLabel={item.dueStr}
                          level={item.level as AlertLevel}
                          isProcessed={item.dueStr === "已处理"}
                          onClick={() =>
                            handleTaskSelect({
                              title: item.title,
                              priorityColor:
                                item.level === "high"
                                  ? "red"
                                  : item.level === "medium"
                                    ? "amber"
                                    : "blue",
                              desc: item.desc,
                              updateStr: "刚刚",
                              type: item.category,
                              decisionRequired: item.priorityText,
                              decisions: item.decisions,
                              customTimeline: item.customTimeline,
                            })
                          }
                        />
                      ))
                    ) : (
                      <div className="h-32 flex flex-col items-center justify-center text-gray-400 text-xs bg-gray-50/40 rounded-[24px] border border-dashed border-gray-200/60 font-medium w-full basis-full shrink-0 grow-0 snap-center">
                        <span>暂无该级别预警项</span>
                      </div>
                    )}
                  </SwipeCarousel>
                </>
              )}

              {abnormalCategory === "费用行为" && (
                <>
                  <StatusCountGrid
                    statusFilter={statusFilter}
                    onToggleFilter={toggleStatusFilter}
                    counts={expenseStatusCounts}
                  />

                  <SwipeCarousel
                    scrollRef={expenseScrollRef}
                    itemCount={filteredEmps.length}
                    onScroll={(direction) =>
                      scrollContainer(expenseScrollRef, direction)
                    }
                  >
                    {filteredEmps.length > 0 ? (
                      filteredEmps.map((emp) => (
                        <AbnormalSwipeCard
                          key={emp.id}
                          title={emp.title}
                          subtitle={`${emp.department} · ${emp.name}`}
                          desc={emp.desc}
                          statusLabel={getEmployeeStatusLabel(emp.status)}
                          level={getEmployeeAlertLevel(emp.status)}
                          isProcessed={emp.status === "resolved"}
                          onClick={() => setSelectedEmp(emp)}
                        />
                      ))
                    ) : (
                      <div className="h-32 flex flex-col items-center justify-center text-gray-400 text-xs bg-gray-50/40 rounded-[24px] border border-dashed border-gray-200/60 font-medium w-full basis-full shrink-0 grow-0 snap-center">
                        <span>暂无该状态案例</span>
                      </div>
                    )}
                  </SwipeCarousel>
                </>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="expenses_content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Top Overview Cards for Expense Control */}
            <div className="grid grid-cols-1 gap-4 mb-8">
              <div className="bg-gradient-to-br from-[#FFF5F5] to-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-red-100 relative overflow-hidden group hover:-translate-y-0.5 transition-transform">
                <TrendingDown className="absolute right-[-10px] bottom-[-10px] w-20 h-20 text-red-500 opacity-5 group-hover:opacity-10 transition-opacity" />
                <span className="text-[13px] font-bold text-red-600 mb-1 block tracking-tight">
                  预算偏离及超支预警
                </span>
                <div className="text-[32px] font-black text-[#333] tracking-tighter">
                  2{" "}
                  <span className="text-[13px] font-bold text-red-500 tracking-normal">
                    处
                  </span>
                </div>
                <span className="text-[11px] font-bold text-white bg-red-500 px-4.5 py-4 rounded-md shadow-sm mt-2.5 inline-flex items-center gap-1">
                  <AlertCircle size={12} /> 超预算熔断限额中
                </span>
              </div>

              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-200 hover:border-amber-200 relative overflow-hidden group hover:-translate-y-0.5 transition-transform">
                <span className="text-[13px] font-bold text-gray-500 mb-1 block tracking-tight">
                  合规审查及报销拦截
                </span>
                <div className="text-[32px] font-black text-[#333] tracking-tighter group-hover:text-amber-600 transition-colors">
                  2{" "}
                  <span className="text-[13px] font-bold text-gray-400 tracking-normal">
                    条
                  </span>
                </div>
                <span className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-4 py-4 rounded-md mt-2.5 inline-block">
                  智能穿透模型前置质询
                </span>
              </div>

              <div className="bg-gradient-to-br from-[#F4FAF6] to-white rounded-[20px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-emerald-100 relative overflow-hidden group hover:-translate-y-0.5 transition-transform">
                <Target className="absolute right-[-10px] bottom-[-10px] w-20 h-20 text-emerald-500 opacity-5 group-hover:opacity-10 transition-opacity" />
                <span className="text-[13px] font-bold text-emerald-600 mb-1 block tracking-tight">
                  节支降本潜在红利效益
                </span>
                <div className="text-[32px] font-black text-[#333] tracking-tighter">
                  52.5{" "}
                  <span className="text-[13px] font-bold text-emerald-500 tracking-normal">
                    万元
                  </span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/50 px-4 py-4 rounded-md mt-2.5 inline-flex items-center gap-1">
                  绿色智慧免票节支
                </span>
              </div>
            </div>

            {/* Middle Grid (3 Expense Control categories in 3 columns) */}
            <div className="grid grid-cols-1 gap-4 mb-8 items-stretch">
              <div className="h-full">
                <RiskCard
                  title="预算超开预警"
                  icon={TrendingDown}
                  data={expenseBudgetAlerts}
                  onTaskSelect={handleTaskSelect}
                />
              </div>

              <div className="h-full">
                <RiskCard
                  title="合规报销异常"
                  icon={FileWarning}
                  data={expenseComplianceAnomalies}
                  onTaskSelect={handleTaskSelect}
                />
              </div>

              <div className="h-full">
                <RiskCard
                  title="降本节约效益"
                  icon={Target}
                  data={expenseCostReductions}
                  isOpportunity={true}
                  onTaskSelect={handleTaskSelect}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 员工行为详情 Modal */}
      <AnimatePresence>
        {selectedEmp && (
          <div className="fixed inset-0 bg-[#333]/40 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[24px] border border-[#E5E0D8] w-full max-h-[85vh] p-5 shadow-xl relative flex flex-col overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedEmp(null)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors z-[100] cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="flex items-start gap-4 pb-5 border-b border-[#F5F3ED] mb-5">
                <div className="flex-1">
                  <div className="flex justify-between items-start pr-6 relative">
                    <h3 className="text-[19px] font-extrabold text-gray-900 mb-2 leading-tight">
                      {selectedEmp.title}
                    </h3>
                  </div>
                  <div className="flex items-center flex-wrap gap-2.5 text-[13px] text-gray-500 font-bold mb-3">
                    <span
                      className={`text-[11.5px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 border ${
                        selectedEmp.status === "pending"
                          ? "bg-red-50 text-red-600 border-red-200"
                          : selectedEmp.status === "interviewed" ||
                              selectedEmp.status === "suspended"
                            ? "bg-amber-50 text-amber-600 border-amber-200"
                            : "bg-gray-100 text-gray-500 border-gray-200"
                      }`}
                    >
                      <Activity size={13} className="stroke-[2.5]" />
                      {selectedEmp.status === "pending"
                        ? "待处理"
                        : selectedEmp.status === "interviewed" ||
                            selectedEmp.status === "suspended"
                          ? "处理中"
                          : "已处理"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-gray-400" />{" "}
                      {selectedEmp.department}
                    </span>
                    <span className="text-gray-200">|</span>
                    <span className="flex items-center gap-1.5">
                      <Users size={14} className="text-gray-400" />{" "}
                      {selectedEmp.role}
                    </span>
                    <span className="text-gray-200">|</span>
                    <span className="text-gold flex items-center gap-1.5">
                      <User size={14} className="text-gold/60" />{" "}
                      {selectedEmp.name}
                    </span>
                  </div>
                  {selectedEmp.isAutopilot && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8F5E9]/60 border border-emerald-200 text-emerald-700 font-bold text-[11px] rounded-lg animate-pulse w-fit">
                      <Zap
                        size={12}
                        className="text-emerald-500 fill-emerald-500"
                      />
                      AI 智能监控自动识别与处置流转中
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[13px] font-extrabold text-gray-900 mb-3 flex items-center gap-4">
                    <Activity size={16} className="text-gold" />
                    异常行为情况说明
                  </h4>
                  <div className="bg-[#F8F7F4] border border-[#E5E0D8]/60 p-4 rounded-2xl text-[13px] text-gray-600 font-medium leading-relaxed shadow-inner">
                    {selectedEmp.desc}
                  </div>
                </div>

                <div>
                  <h4 className="text-[13px] font-extrabold text-gray-900 mb-3 flex items-center gap-4">
                    <TrendingUp size={16} className="text-gold" />
                    风险识别与流转时间轴
                  </h4>
                  <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#E5E0D8] before:via-[#E5E0D8] before:to-transparent">
                    {selectedEmp.timeline?.map((item, index) => (
                      <div
                        key={index}
                        className="relative flex items-center justify-between"
                      >
                        <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white bg-[#FDFCF9] text-gold shadow shrink-0 z-10 text-[10px] ml-[-0.5rem] mr-4">
                          {item.status === "completed" ? (
                            <CheckCircle
                              size={14}
                              className="text-emerald-500"
                            />
                          ) : item.status === "current" ? (
                            <Activity size={14} className="animate-pulse" />
                          ) : (
                            <Clock size={12} className="text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1 p-4 rounded-[16px] border border-[#E5E0D8]/60 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.02)] relative">
                          <span
                            className={`text-[10px] font-bold px-4 py-4.5 rounded-full mb-2 inline-block ${
                              item.status === "completed"
                                ? "bg-emerald-50 text-emerald-600"
                                : item.status === "current"
                                  ? "bg-amber-50 text-amber-600"
                                  : "bg-gray-50 text-gray-400"
                            }`}
                          >
                            {item.phase}{" "}
                            {item.status === "completed"
                              ? "已完成"
                              : item.status === "current"
                                ? "进行中"
                                : "未开始"}
                          </span>
                          <p className="text-[11px] text-gray-500 leading-snug font-medium">
                            {item.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F5F3ED] flex justify-end gap-4">
                <button
                  onClick={() => setSelectedEmp(null)}
                  className="px-4 py-2 text-xs font-bold text-gray-500 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    handleTaskSelect({
                      title: "员工行为核查及谈话",
                      priorityColor: "amber",
                      desc: "已分发通知，需启动针对该小组重点人员的合规审查，约谈团队负责人，限制部分先期权限。",
                      updateStr: "刚刚",
                      type: "异常行为",
                      decisionRequired:
                        "【行为调查决议】是否提级为严重违规事件进行立案调查：",
                      decisions: [
                        {
                          label: "指派督查专员并要求出具书面检讨报告",
                          action: "primary",
                          desc: "自动下发问询函至员工所属部门负责人及员工本人，限期3个工作日内整改并反馈书面理由。",
                        },
                      ],
                    });
                    setSelectedEmp(null);
                  }}
                  className="px-4.5 py-2 text-xs font-black text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
                >
                  分配跟进处理
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Task Alert Details Modal */}
      <AnimatePresence>
        {selectedTaskAlert && (
          <div className="fixed inset-0 bg-[#333]/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[28px] border border-[#E5E0D8]/60 w-full max-w-[620px] max-h-[85vh] shadow-xl relative flex flex-col overflow-hidden"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedTaskAlert(null)}
                className="absolute right-5 top-5 text-gray-450 hover:text-gray-650 rounded-full hover:bg-gray-100/60 p-1.5 transition-colors z-[100] cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="flex-1 min-h-0 overflow-y-auto p-6 pt-8 scrollbar-hide">
              <div className="flex items-start gap-4 pb-6 border-b border-[#F5F3ED] mb-5">
                <div
                  className={`w-16 h-16 rounded-[20px] shadow-sm border border-white flex items-center justify-center flex-shrink-0 ${
                    selectedTaskAlert.priorityColor === "red"
                      ? "bg-red-50 text-red-500"
                      : selectedTaskAlert.priorityColor === "amber"
                        ? "bg-amber-50 text-amber-500"
                        : "bg-blue-50 text-blue-500"
                  }`}
                >
                  <AlertCircle size={32} />
                </div>

                <div className="flex-1 min-w-0 pr-6">
                  <h3 className="text-[24px] font-extrabold text-gray-900 leading-tight mb-2">
                    {selectedTaskAlert.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1.5 rounded-md">
                      {selectedTaskAlert.type}
                    </span>
                    <span className="text-gray-300 text-xs">|</span>
                    <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1">
                      <Clock size={12} className="text-gray-300" />
                      更新于 {selectedTaskAlert.updateStr}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {selectedTaskAlert.customTimeline ? (
                  <div className="space-y-6">
                    {/* Item Description (事项 Block) */}
                    <div className="bg-[#FCFAF6] border border-[#EBE7DF] p-5 rounded-[22px] space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
                      <h4 className="text-[14px] font-extrabold text-[#333] flex items-center gap-2">
                        <Search size={15} className="text-[#8B7355] stroke-[3]" />
                        <span>事项</span>
                      </h4>
                      <p className="text-[13px] text-[#555] font-semibold leading-relaxed">
                        {selectedTaskAlert.desc}
                      </p>
                    </div>

                    {/* Timeline Block */}
                    <div className="space-y-4">
                      <h4 className="text-[14.5px] font-extrabold text-[#333] mb-4 flex items-center gap-2">
                        <Activity size={16} className="text-[#8B7355] stroke-[2.5]" />
                        <span>事件响应时间轴</span>
                      </h4>
                      <div className="relative space-y-7 before:absolute before:left-[5px] before:top-2.5 before:bottom-2.5 before:w-[1.5px] before:bg-gray-150">
                        {selectedTaskAlert.customTimeline.map((item: any, idx: number) => {
                          const isTaskDriver = item.title.includes("任务驱动");
                          const isFeedback = item.title.includes("结果反馈");
                          const isPending = item.status === "pending" || isFeedback;
                          
                          let dotColor = "bg-[#10B981]"; // Solid bright green
                          if (isPending) {
                            dotColor = "bg-[#FF5D5D]"; // Solid bright red
                          }

                          return (
                            <div key={idx} className="relative pl-8 flex flex-col items-start w-full">
                              {/* Bullet Dot - mathematically aligned with center on line (at 5px left) */}
                              <span className={`absolute left-[1px] top-2 w-[9px] h-[9px] rounded-full ring-[3.5px] ring-white ${dotColor}`} />
                              
                              {isTaskDriver ? (
                                <div className="w-full bg-white border border-gray-100 shadow-[0_2px_16px_rgba(0,0,0,0.02)] p-4 rounded-[18px] space-y-1">
                                  <h5 className="font-extrabold text-[12.5px] text-gray-900 leading-tight">
                                    {item.title}
                                  </h5>
                                  <p className="text-[12px] text-gray-500 leading-relaxed font-semibold">
                                    {item.originalText || item.content}
                                  </p>
                                </div>
                              ) : isFeedback ? (
                                <div className="w-full bg-[#FFF5F5]/40 border border-red-100 p-4 rounded-[18px] space-y-1">
                                  <h5 className="font-extrabold text-[12.5px] text-[#D32F2F] leading-tight">
                                    {item.title}
                                  </h5>
                                  <p className="text-[12px] text-[#FF4D4D] leading-relaxed font-bold">
                                    {item.originalText || item.content}
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-1 pl-1">
                                  <h5 className="font-extrabold text-[12.5px] text-gray-950 leading-tight">
                                    {item.title}
                                  </h5>
                                  <p className="text-[12px] text-gray-500 leading-relaxed font-semibold">
                                    {item.originalText || item.content}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-[13px] font-extrabold text-[#333] mb-3 flex items-center gap-3">
                      <Activity size={16} className="text-gold" />
                      风险描述及研判说明
                    </h4>
                    <div className="bg-[#F8F7F4] border border-[#E5E0D8]/60 p-4 rounded-2xl text-[13.5px] text-gray-600 font-medium leading-relaxed">
                      {selectedTaskAlert.desc}
                    </div>
                  </div>
                )}
              </div>
              </div>

              <div className="shrink-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 rounded-b-[28px] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTaskAlert(null)}
                  className="px-5 py-2.5 text-[13px] font-bold text-gray-500 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all cursor-pointer active:scale-95"
                >
                  挂起并关闭
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTaskAlert(null);
                  }}
                  className="px-5 py-2.5 text-[13px] font-black text-white bg-[#8B7355] hover:bg-[#78644A] rounded-xl transition-all shadow-[0_4px_12px_rgba(139,115,85,0.25)] flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>确认</span>
                  <ArrowUpRight size={14} className="stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky Chat / Search at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FAF8F5]/98 to-white/95 backdrop-blur-md border-t border-[#E5E0D8]/60 z-[40] pb-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (searchTerm.trim()) {
              setSearchTerm("");
            }
          }}
          className="w-full h-full relative"
        >
          <div className="w-full max-w-[480px] mx-auto bg-white rounded-[32px] border border-[#E5E0D8]/80 shadow-[0_8px_30px_rgba(139,115,85,0.06)] px-5 py-2.5 flex items-center gap-3 transition-all focus-within:border-[#8B7355]/50 focus-within:shadow-[0_8px_30px_rgba(139,115,85,0.12)]">
            {/* Left Camera Button */}
            {!searchTerm && (
              <button
                type="button"
                className="text-[#8B7355] hover:text-[#7A6244] hover:scale-105 transition-all p-1.5 cursor-pointer shrink-0 bg-[#FAF8F5] rounded-full"
                title="拍照或上传"
              >
                <Camera size={22} className="stroke-[2.5]" />
              </button>
            )}

            {/* Input field */}
            <input
              type="text"
              placeholder="发消息或按住说话..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none py-1.5 text-[15px] font-bold text-gray-800 placeholder:text-gray-400/80"
            />

            {!searchTerm ? (
              <>
                {/* Right Radio/Wave circle button */}
                <button
                  type="button"
                  className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer"
                  title="按住说话"
                >
                  <Radio size={15} className="stroke-[2.5]" />
                </button>

                {/* Right Plus circle button */}
                <button
                  type="submit"
                  className="w-8.5 h-8.5 rounded-full border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355] bg-[#FAF8F5] hover:bg-[#8B7355] hover:text-white transition-all hover:scale-105 shrink-0 cursor-pointer"
                  title="发送"
                >
                  <Plus size={15} className="stroke-[2.5]" />
                </button>
              </>
            ) : (
              /* Solid gold filled arrow-up button matching theme style */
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

// === Risk Alerts Secondary Page ===
const opportunityPolicyData = [
  {
    level: "high",
    title: "北交所“深改19条”红利窗口",
    desc: "北交所出台降低投资者资金门槛并简化挂牌流程，契合我司在手储备的中小高新技术企业。建议加速推进相关企业转板或首发意向，争取首批发行红利。",
  },
  {
    level: "medium",
    title: "合资QFLP和QDLP政策放宽",
    desc: "地方出台政策简化了境外有限合伙人准入核准，适合联合我司海外渠道推介中外合资科创基金，吸纳境外低成本长线资金。",
  },
];

const opportunityClientData = [
  {
    level: "high",
    title: "某贵州大型国企合并临时沉淀资金3.5亿",
    desc: "该核心国企近期重大资产重组账户存续闲置高流动性资金约3.5亿元（持续约30-45天）。可联动我司资产管理部设计短期专户固收增值凭证，精准引流认购。",
  },
  {
    level: "high",
    title: "芯辰半导体启动供应链Pre-IPO轮融资",
    desc: "知名半导体供应链头部企业当前正在物色跟投券商。我司作为辅导团队深度跟进，可建议旗下私募股权子公司直投LP资金参投，锁定保荐承销席位。",
  },
];

// === Team Management Secondary Page ===

export default RiskAlertsPage;
