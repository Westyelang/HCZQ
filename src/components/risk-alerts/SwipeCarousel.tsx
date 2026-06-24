import React, { type RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SwipeCarouselProps {
  scrollRef: RefObject<HTMLDivElement | null>;
  itemCount: number;
  onScroll: (direction: "left" | "right") => void;
  children: React.ReactNode;
}

export const SwipeCarousel: React.FC<SwipeCarouselProps> = ({
  scrollRef,
  itemCount,
  onScroll,
  children,
}) => (
  <div className="relative w-full min-w-0">
    <div
      ref={scrollRef}
      className="flex overflow-x-auto gap-3 pb-2 snap-x snap-mandatory scrollbar-hide w-full min-w-0 items-stretch"
    >
      {children}
    </div>

    {itemCount > 0 && (
      <div className="flex justify-end items-center gap-1.5 mt-2 pr-2">
        <div className="flex items-center gap-1 mr-2 opacity-60">
          {Array.from({ length: Math.min(itemCount, 5) }).map((_, idx) => (
            <div
              key={idx}
              className="w-1.5 h-1.5 rounded-full bg-[#8B7355]/40"
            />
          ))}
          {itemCount > 5 && (
            <div className="w-1 h-1 rounded-full bg-[#8B7355]/20" />
          )}
        </div>
        <button
          type="button"
          onClick={() => onScroll("left")}
          className="w-6 h-6 rounded-full bg-white border border-gold/15 flex items-center justify-center text-[#8B7355] hover:bg-[#8B7355] hover:text-white hover:border-[#8B7355] transition-all cursor-pointer shadow-sm"
          title="上一张"
        >
          <ChevronLeft size={13} className="stroke-[3]" />
        </button>
        <button
          type="button"
          onClick={() => onScroll("right")}
          className="w-6 h-6 rounded-full bg-white border border-gold/15 flex items-center justify-center text-[#8B7355] hover:bg-[#8B7355] hover:text-white hover:border-[#8B7355] transition-all cursor-pointer shadow-sm"
          title="下一张"
        >
          <ChevronRight size={13} className="stroke-[3]" />
        </button>
      </div>
    )}
  </div>
);
