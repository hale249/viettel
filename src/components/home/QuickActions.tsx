"use client";
import React, { useState, useRef, useEffect } from "react";
import parse from "html-react-parser";
import type { QuickAction } from "@/lib/api";

interface Props {
  actions: QuickAction[];
}

const QuickActions: React.FC<Props> = ({ actions }) => {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    checkScroll();
    const handleResize = () => checkScroll();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scroll = (left: boolean) => {
    if (!scrollRef.current) return;
    const amt = window.innerWidth >= 640 ? 200 : 150;
    scrollRef.current.scrollBy({ left: left ? -amt : amt, behavior: "smooth" });
    setTimeout(checkScroll, 300);
  };

  return (
    <div className="relative w-full">
      {/* Left Scroll Button */}
      <button
        onClick={() => scroll(true)}
        disabled={!canScrollLeft}
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border ${
          canScrollLeft
            ? "text-primary-600 hover:bg-primary-50 hover:border-primary-300 cursor-pointer"
            : "text-gray-300 cursor-not-allowed"
        }`}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Right Scroll Button */}
      <button
        onClick={() => scroll(false)}
        disabled={!canScrollRight}
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border ${
          canScrollRight
            ? "text-primary-600 hover:bg-primary-50 hover:border-primary-300 cursor-pointer"
            : "text-gray-300 cursor-not-allowed"
        }`}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Scrollable Actions */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 px-6 py-4 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.link || "#"}
            className={`flex-shrink-0 min-w-[140px] sm:min-w-[170px] ${action.bgColor} ${action.hoverColor} rounded-2xl p-3 sm:p-4 text-center cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg border border-gray-100 group`}
          >
            <div className="flex justify-center mb-2 sm:mb-3 transform group-hover:scale-110 transition-transform">
              {parse(action.icon)}
            </div>
            <div className="flex justify-center">
              <span className="text-sm sm:text-base font-bold text-gray-900 whitespace-nowrap">
                {action.title}
              </span>
            </div>
          </a>
        ))}
      </div>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default QuickActions;
