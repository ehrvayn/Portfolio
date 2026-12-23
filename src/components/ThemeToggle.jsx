"use client";

import { useRef } from "react";
import { useDarkMode } from "../context/DarkmodeProvider";
import { IoSunny } from "react-icons/io5";
import { IoMoon } from "react-icons/io5";

function ThemeToggle({
  className = "",
  ariaLabel = "Toggle Theme",
  tabIndex,
}) {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const toggleBtnRef = useRef(null);

  const handleThemeToggle = () => {
    const btn = toggleBtnRef.current;

    if (!btn || !document.startViewTransition) {
      toggleDarkMode();
      return;
    }

    const rect = btn.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--ripple-x", `${x}px`);
    document.documentElement.style.setProperty("--ripple-y", `${y}px`);

    const transition = document.startViewTransition(() => {
      toggleDarkMode();
    });

    transition.ready.then(() => {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.style.setProperty(
        "--ripple-radius",
        `${endRadius}px`,
      );
    });
  };

  return (
    <button
      ref={toggleBtnRef}
      type="button"
      onClick={handleThemeToggle}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      className={`relative w-10 h-5 sm:w-11 sm:h-6 md:w-12 md:h-6 lg:w-14 lg:h-7 xl:w-16 xl:h-8 cursor-pointer rounded-full flex items-center px-1 shadow-inner transition-colors ${
        darkMode ? "bg-zinc-800" : "bg-zinc-200"
      } ${className}`}
    >
      <div
        className={`w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5 lg:w-[22px] lg:h-[22px] xl:w-6 xl:h-6 rounded-full shadow-md transform flex items-center justify-center text-[11px] sm:text-[12px] md:text-[13px] lg:text-[15px] xl:text-[17px] transition-transform duration-300 ${
          darkMode
            ? "translate-x-4 sm:translate-x-[18px] md:translate-x-5 lg:translate-x-[26px] xl:translate-x-8 bg-zinc-900"
            : "translate-x-0 bg-white"
        }`}
      >
        {darkMode ? <IoMoon className="text-white"/> : <IoSunny />}
      </div>
    </button>
  );
}

export default ThemeToggle;
