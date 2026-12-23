"use client";

import { useEffect, useRef, useState } from "react";
import StackIcon from "../StackIcon";
import { useDarkMode } from "../../context/DarkmodeProvider";

const MAIN_TECHS = [
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "Tailwind", icon: "tailwindcss" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "ExpressJS", icon: "express" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "React Native", icon: "reactnative" },
  { name: "Expo", icon: "expo" },
  { name: "SQLite", icon: "sqlite" },
];

const SECTIONS = [
  {
    label: "Frontend",
    techs: [
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Tailwind", icon: "tailwindcss" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Next.js", icon: "nextdotjs" },
    ],
  },
  {
    label: "Backend",
    techs: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "ExpressJS", icon: "express" },
    ],
  },
  {
    label: "Mobile",
    techs: [
      { name: "React Native", icon: "reactnative" },
      { name: "Expo", icon: "expo" },
      { name: "NativeWind", icon: "nativewind" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    label: "Tools",
    techs: [
      { name: "GitHub", icon: "github" },
      { name: "VSCode", icon: "visualstudiocode" },
      { name: "Figma", icon: "figma" },
      { name: "Canva", icon: "canva" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    label: "Security",
    techs: [
      { name: "JWT", icon: "jsonwebtokens" },
      { name: "bcrypt", icon: "bcrypt" },
      { name: "OAuth", icon: "oauth" },
      { name: "Auth0", icon: "auth0" },
    ],
  },
  {
    label: "AI",
    techs: [
      { name: "Gemini", icon: "googlegemini" },
      { name: "Groq", icon: "groq" },
      { name: "Anthropic", icon: "anthropic" },
      { name: "OpenCode", icon: "opencode" },
      { name: "AntiGravity", icon: "antigravity" },
      { name: "OpenAI", icon: "openai" },
    ],
  },
  {
    label: "Cloud",
    techs: [{ name: "GCP", icon: "googlecloud" }],
  },
];

function TechTile({ tech, darkMode, className = "w-[40px] sm:w-[64px]" }) {
  return (
    <div
      className={`group flex flex-col items-center gap-1 ${className}`}
      title={tech.name}
    >
      <div
        className={`w-full aspect-square flex items-center justify-center p-1.5 border transition-colors ${
          darkMode
            ? "bg-gray-500/10 hover:bg-gray-500/20 border-gray-600/30 text-white"
            : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-black"
        }`}
      >
        <StackIcon name={tech.icon} />
      </div>
      <span
        className={`w-full truncate text-center text-[10px] sm:text-[12px] leading-tight font-mono uppercase tracking-tight ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        {tech.name}
      </span>
    </div>
  );
}

function TechStack() {
  const { darkMode } = useDarkMode();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isModalOpen) return;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus();
      }
    };
  }, [isModalOpen]);

  const focusRingClass = darkMode
    ? "focus-visible:outline-gray-200"
    : "focus-visible:outline-gray-900";

  const sectionLabelClass = `text-[9px] uppercase tracking-[0.15em] font-mono font-semibold ${
    darkMode ? "text-gray-200" : "text-gray-900"
  }`;

  return (
    <>
      <div
        className={`py-4 px-3 sm:py-6 sm:px-6 flex-1 min-h-0 backdrop-blur-sm border flex flex-col gap-4 ${
          darkMode
            ? "bg-[#17171a] border-gray-500/40 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-white border-gray-500/40 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
        }`}
      >
        <h2
          className={`text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl uppercase font-mono font-bold tracking-tight ${
            darkMode ? "text-gray-200" : "text-gray-900"
          }`}
        >
          Tech Stack
        </h2>

        <div
          className="grid grid-cols-5 justify-items-center gap-x-2 gap-y-3"
          aria-label="Main tech stack"
        >
          {MAIN_TECHS.map((tech) => (
            <TechTile
              key={tech.name}
              tech={tech}
              darkMode={darkMode}
              className="w-full max-w-[64px] sm:max-w-[76px]"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          aria-haspopup="dialog"
          className={`mt-auto inline-flex h-11 w-full items-center justify-center gap-2 border px-4 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRingClass} ${
            darkMode
              ? "bg-gray-500/10 hover:bg-gray-500/20 border-gray-600/30 text-gray-200"
              : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-900"
          }`}
        >
          <i className="bi bi-grid text-sm" aria-hidden="true" />
          View All Tech Stack
        </button>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-tech-stack-title"
            onClick={(event) => event.stopPropagation()}
            className={`flex max-h-[85dvh] w-full max-w-3xl flex-col border shadow-2xl ${
              darkMode
                ? "bg-[#17171a] border-gray-500/40 text-gray-200"
                : "bg-white border-gray-500/40 text-gray-900"
            }`}
          >
            <div
              className={`flex shrink-0 items-center justify-between gap-4 border-b px-4 py-3 sm:px-6 sm:py-4 ${
                darkMode ? "border-gray-700" : "border-gray-200"
              }`}
            >
              <h2
                id="all-tech-stack-title"
                className={`text-sm sm:text-base md:text-lg uppercase font-mono font-bold tracking-tight ${
                  darkMode ? "text-gray-200" : "text-gray-900"
                }`}
              >
                Tech Stack
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close tech stack"
                className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRingClass} ${
                  darkMode
                    ? "bg-gray-500/10 hover:bg-gray-500/20 border-gray-600/30 text-gray-200"
                    : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-900"
                }`}
              >
                <i className="bi bi-x-lg text-sm" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto p-4 sm:p-6">
              {SECTIONS.map((section) => (
                <div key={section.label}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={sectionLabelClass}>{section.label}</span>
                    <div
                      className={`flex-1 h-[1px] ${
                        darkMode ? "bg-white" : "bg-black"
                      } opacity-20`}
                    />
                  </div>

                  <div className="grid grid-cols-4 justify-items-center gap-x-2 gap-y-3 sm:grid-cols-8">
                    {section.techs.map((tech) => (
                      <TechTile
                        key={tech.name}
                        tech={tech}
                        darkMode={darkMode}
                        className="w-16 sm:w-[76px]"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TechStack;
