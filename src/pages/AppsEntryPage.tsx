import React from "react";
import { motion } from "motion/react";
import { PieChart, ShieldAlert, TrendingUp, ClipboardList, ChevronLeft, ChevronRight } from "lucide-react";

interface AppsEntryPageProps {
  onNavigate: (view: "risk_alerts" | "institutional_client" | "business_analysis") => void;
}

export const AppsEntryPage: React.FC<AppsEntryPageProps> = ({ onNavigate }) => {
  const [startIndex, setStartIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = React.useState(340); // default robust fallback

  // Measure container width for pixel-perfect responsive fitting of exactly 3 cards
  React.useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const CARDS = [
    {
      id: "institutional_client",
      name: "机构服务",
      icon: PieChart,
      color: "bg-red-50 text-red-500",
      onClick: () => onNavigate("institutional_client"),
    },
    {
      id: "risk_alerts",
      name: "异常提醒",
      icon: ShieldAlert,
      color: "bg-emerald-50 text-emerald-600",
      onClick: () => onNavigate("risk_alerts"),
    },
    {
      id: "business_analysis",
      name: "经营分析",
      icon: TrendingUp,
      color: "bg-blue-50 text-blue-500",
      onClick: () => onNavigate("business_analysis"),
    },
    {
      id: "task_supervision",
      name: "任务督办",
      icon: ClipboardList,
      color: "bg-amber-50 text-amber-500",
      opacity: "opacity-90",
    },
  ];

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const handleNext = () => {
    if (startIndex < CARDS.length - 3) {
      setStartIndex(startIndex + 1);
    }
  };

  // Gap between cards is 8px (gap-2)
  const gap = 8;
  // Exactly 3 cards visible. Calculate width of each card to stretch and fill perfectly.
  const cardWidth = Math.max(80, (containerWidth - gap * 2) / 3);
  // Total slide amount is index * (cardWidth + gap)
  const slideOffset = startIndex * (cardWidth + gap);

  return (
    <div className="flex-1 flex flex-col min-h-full relative overflow-hidden bg-gradient-to-br from-[#FDFBF7] to-[#F4F1E8] px-5 pt-5">
      {/* App Carousel Section */}
      <div className="z-10 w-full flex flex-col gap-3">
        {/* Cards Viewport Container */}
        <div className="w-full overflow-hidden px-2 py-2" ref={containerRef}>
          <motion.div
            animate={{ x: -slideOffset }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex flex-nowrap"
            style={{ gap: `${gap}px` }}
          >
            {CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  whileHover={card.onClick ? { y: -2 } : {}}
                  whileTap={card.onClick ? { y: 0, scale: 0.98 } : {}}
                  onClick={card.onClick}
                  style={{ width: cardWidth, height: cardWidth * 1.05 }}
                  className={`shrink-0 bg-white/90 backdrop-blur-md rounded-[24px] border border-[#E5E0D8]/80 shadow-[0_6px_16px_rgba(139,115,85,0.05)] flex flex-col items-center justify-center gap-2.5 transition-[border-color,box-shadow] duration-200 relative ${
                    card.onClick
                      ? "cursor-pointer hover:border-[#8B7355]/30 hover:shadow-[0_8px_20px_rgba(139,115,85,0.1)]"
                      : "cursor-default select-none"
                  } ${card.opacity || ""}`}
                >
                  <div className={`w-[42px] h-[42px] rounded-2xl ${card.color} flex items-center justify-center shrink-0`}>
                    <Icon size={20} className="stroke-[2.5]" />
                  </div>
                  <span className="font-extrabold text-[12.5px] text-gray-800 whitespace-nowrap">
                    {card.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Navigation Buttons positioned bottom right of the list */}
        <div className="flex justify-end items-center gap-2 pr-1">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className={`w-7 h-7 rounded-full border border-[#8B7355]/20 flex items-center justify-center text-[#8B7355] bg-white/95 shadow-[0_2px_6px_rgba(139,115,85,0.05)] transition-all shrink-0 cursor-pointer ${
              startIndex === 0
                ? "opacity-25 cursor-not-allowed"
                : "hover:bg-[#8B7355] hover:text-white hover:scale-105 active:scale-95"
            }`}
            title="上一页"
          >
            <ChevronLeft size={14} className="stroke-[2.5]" />
          </button>

          <button
            onClick={handleNext}
            disabled={startIndex >= CARDS.length - 3}
            className={`w-7 h-7 rounded-full border border-[#8B7355]/20 flex items-center justify-center text-[#8B7355] bg-white/95 shadow-[0_2px_6px_rgba(139,115,85,0.05)] transition-all shrink-0 cursor-pointer ${
              startIndex >= CARDS.length - 3
                ? "opacity-25 cursor-not-allowed"
                : "hover:bg-[#8B7355] hover:text-white hover:scale-105 active:scale-95"
            }`}
            title="下一页"
          >
            <ChevronRight size={14} className="stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};


