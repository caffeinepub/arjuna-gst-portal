import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const DARK_MODE_KEY = "gst-dark-mode";

export default function UtilityBar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(DARK_MODE_KEY) === "true";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem(DARK_MODE_KEY, isDark ? "true" : "false");
  }, [isDark]);

  return (
    <div className="w-full bg-gov-navy text-white py-1.5 px-3 md:px-4 text-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Hidden on mobile, visible on md+ */}
        <div className="hidden md:flex items-center gap-3">
          <span className="font-semibold tracking-wide text-gray-200">
            GOVERNMENT OF INDIA
          </span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-300">Goods and Services Tax Network</span>
        </div>
        {/* On mobile, show a compact left side */}
        <div className="flex md:hidden items-center">
          <span className="text-gray-400 text-xs">GST Network</span>
        </div>
        <div className="flex items-center gap-2 md:gap-4 text-gray-300">
          <a
            href="#main-content"
            className="hidden sm:inline hover:text-white hover:underline focus:outline-none focus:underline"
          >
            Skip to Main Content
          </a>
          <span className="hidden sm:inline text-gray-500">|</span>
          <span className="hidden sm:inline hover:text-white hover:underline cursor-pointer">
            Screen Reader Access
          </span>
          <span className="hidden sm:inline text-gray-500">|</span>
          <div className="flex gap-1">
            <button type="button" className="hover:text-white font-medium">
              Hindi
            </button>
            <span>|</span>
            <button type="button" className="text-white font-medium underline">
              English
            </button>
          </div>
          <span className="text-gray-500">|</span>
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="flex items-center gap-1 hover:text-white transition-colors p-0.5 rounded"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            data-ocid="utility.dark_mode.toggle"
          >
            {isDark ? <Sun size={13} /> : <Moon size={13} />}
            <span className="hidden sm:inline text-xs">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
