import React from "react";

export type StatusFilter = "全部" | "今日新增" | "处理中" | "已处理";

interface StatusCountGridProps {
  statusFilter: StatusFilter;
  onToggleFilter: (filter: Exclude<StatusFilter, "全部">) => void;
  counts: {
    newToday: number;
    inProgress: number;
    resolved: number;
  };
}

const STATUS_ITEMS = [
  {
    key: "今日新增" as const,
    label: "今日新增",
    activeClass:
      "bg-red-50 border-red-200 text-red-650 shadow-none scale-[1.02]",
    idleClass:
      "bg-red-50/40 border-red-100/60 text-red-600 hover:bg-red-50/80 hover:shadow-sm",
    labelClass: "text-red-600/80",
    valueClass: "text-red-600",
    countKey: "newToday" as const,
  },
  {
    key: "处理中" as const,
    label: "处理中",
    activeClass:
      "bg-amber-50 border-amber-200 text-amber-650 shadow-none scale-[1.02]",
    idleClass:
      "bg-amber-50/40 border-amber-100/60 text-amber-600 hover:bg-amber-50/80 hover:shadow-sm",
    labelClass: "text-amber-600/80",
    valueClass: "text-[#D97706]",
    countKey: "inProgress" as const,
  },
  {
    key: "已处理" as const,
    label: "已处理",
    activeClass:
      "bg-emerald-50 border-emerald-200 text-emerald-650 shadow-none scale-[1.02]",
    idleClass:
      "bg-emerald-50/40 border-emerald-100/60 text-emerald-600 hover:bg-emerald-50/80 hover:shadow-sm",
    labelClass: "text-emerald-600/80",
    valueClass: "text-emerald-600",
    countKey: "resolved" as const,
  },
];

export const StatusCountGrid: React.FC<StatusCountGridProps> = ({
  statusFilter,
  onToggleFilter,
  counts,
}) => (
  <div className="grid grid-cols-3 gap-4 shrink-0">
    {STATUS_ITEMS.map((item) => (
      <button
        key={item.key}
        type="button"
        onClick={() => onToggleFilter(item.key)}
        className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border cursor-pointer ${
          statusFilter === item.key ? item.activeClass : item.idleClass
        }`}
      >
        <span className={`text-[11px] font-bold ${item.labelClass}`}>
          {item.label}
        </span>
        <span
          className={`text-[22px] font-black leading-none mt-1.5 ${item.valueClass}`}
        >
          {counts[item.countKey]}
        </span>
      </button>
    ))}
  </div>
);
