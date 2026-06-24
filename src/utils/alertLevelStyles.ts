export type AlertLevel = "high" | "medium" | "low";

export function getAlertLevelStyles(level: AlertLevel) {
  const isHigh = level === "high";
  const isMedium = level === "medium";

  return {
    isHigh,
    isMedium,
    borderHoverCls: isHigh
      ? "hover:border-red-300 hover:shadow-[0_8px_24px_rgba(239,68,68,0.06)]"
      : isMedium
        ? "hover:border-amber-300 hover:shadow-[0_8px_24px_rgba(245,158,11,0.06)]"
        : "hover:border-blue-300 hover:shadow-[0_8px_24px_rgba(59,130,246,0.06)]",
    textHoverCls: isHigh
      ? "group-hover:text-red-600"
      : isMedium
        ? "group-hover:text-amber-600"
        : "group-hover:text-blue-600",
    badgeCls: isHigh
      ? "bg-red-50 text-red-600 border-red-100"
      : isMedium
        ? "bg-amber-50 text-amber-600 border-amber-100"
        : "bg-blue-50 text-blue-600 border-blue-100",
    arrowBtnCls: isHigh
      ? "bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white"
      : isMedium
        ? "bg-amber-50 text-amber-500 group-hover:bg-amber-500 group-hover:text-white"
        : "bg-blue-50 text-blue-500 group-hover:bg-blue-500 group-hover:text-white",
  };
}
