import React from "react";
import { ArrowRight, Clock } from "lucide-react";
import {
  getAlertLevelStyles,
  type AlertLevel,
} from "../../utils/alertLevelStyles";

interface AbnormalSwipeCardProps {
  title: string;
  subtitle: string;
  desc: string;
  statusLabel: string;
  level: AlertLevel;
  isProcessed?: boolean;
  onClick: () => void;
}

export const AbnormalSwipeCard: React.FC<AbnormalSwipeCardProps> = ({
  title,
  subtitle,
  desc,
  statusLabel,
  level,
  isProcessed = false,
  onClick,
}) => {
  const { borderHoverCls, textHoverCls, badgeCls, arrowBtnCls } =
    getAlertLevelStyles(level);

  return (
    <div
      className={`relative bg-white rounded-[24px] border border-gold/15 p-4 py-5 flex flex-col group transition-all duration-300 cursor-pointer basis-full shrink-0 grow-0 snap-center shadow-lg border-b-[3px] border-b-gold/10 box-border min-h-[200px] h-full ${borderHoverCls} ${isProcessed ? "grayscale opacity-50 contrast-75" : ""}`}
      onClick={onClick}
    >
      <div className="flex flex-col w-full h-full min-h-[168px]">
        <div className="flex justify-between items-start w-full mb-3 gap-2">
          <h4
            className={`font-black text-[16px] text-[#222] transition-colors leading-snug ${textHoverCls} tracking-tight pr-2`}
          >
            {title}
          </h4>
          <span
            className={`text-[11.5px] font-bold whitespace-nowrap flex items-center gap-1.5 shrink-0 px-2.5 py-1.5 rounded-full border ${badgeCls}`}
          >
            <Clock size={12} className="stroke-[2.5]" />
            {statusLabel}
          </span>
        </div>

        <div className="mb-2 min-h-[28px]">
          <span className="text-[12px] font-bold text-gray-600 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded inline-block">
            {subtitle}
          </span>
        </div>

        <p className="text-[13px] text-gray-500 leading-relaxed font-medium mt-1 mb-2 flex-1 min-h-[3.75rem] line-clamp-3">
          {desc}
        </p>

        <div className="flex justify-end mt-auto pt-1">
          <button
            type="button"
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${arrowBtnCls}`}
          >
            <ArrowRight size={14} className="stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
