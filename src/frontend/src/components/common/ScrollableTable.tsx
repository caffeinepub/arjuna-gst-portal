import { ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface ScrollableTableProps {
  children: React.ReactNode;
  className?: string;
}

export default function ScrollableTable({
  children,
  className = "",
}: ScrollableTableProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [showArrow, setShowArrow] = useState(false);

  const checkScroll = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const canScroll = el.scrollWidth > el.clientWidth + 4;
    const notAtEnd = el.scrollLeft < el.scrollWidth - el.clientWidth - 8;
    setShowArrow(canScroll && notAtEnd);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = wrapRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scrollToEnd = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        className={`gov-table-wrap overflow-x-auto ${className}`}
      >
        {children}
      </div>

      {/* Scroll-to-end arrow indicator — mobile only */}
      {showArrow && (
        <button
          type="button"
          onClick={scrollToEnd}
          aria-label="Scroll table to end"
          className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10
                     flex items-center justify-center
                     w-8 h-8 rounded-full
                     bg-[#0b3c6d] text-white shadow-md
                     animate-pulse-soft"
          style={{ right: 4 }}
        >
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
