"use client";

import { useEffect, useState } from "react";

const LOAD_DURATION = 1100;
const HOLD_DURATION = 500;
const EXIT_DURATION = 850;

function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(timer);
    }

    let frameId;
    let holdTimer;
    let exitTimer;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = Math.min(1, (now - start) / LOAD_DURATION);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));

      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
        return;
      }

      holdTimer = window.setTimeout(() => {
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          setVisible(false);
        }, EXIT_DURATION);
      }, HOLD_DURATION);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`intro-loader fixed inset-0 z-[100] overflow-hidden ${
        exiting ? "intro-loader--exit pointer-events-none" : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div
        className="intro-loader__panel intro-loader__panel--top"
        aria-hidden="true"
      />
      <div
        className="intro-loader__panel intro-loader__panel--bottom"
        aria-hidden="true"
      />

      <div className="intro-loader__content relative z-10 flex h-full flex-col text-gray-200">
        <div className="intro-loader__fade flex items-center justify-between px-5 py-5 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-400 sm:px-8 sm:py-6 sm:text-[10px]">
          <span>Portfolio / 2026</span>
          <span className="hidden sm:inline">Naga City, Philippines</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
          <span className="intro-loader__fade intro-loader__delay-1 mb-4 font-mono text-[9px] uppercase tracking-[0.4em] text-gray-500 sm:text-[10px]">
            Initializing
          </span>
          <div className="overflow-hidden py-1">
            <h1 className="intro-loader__title font-display text-2xl font-light tracking-tight text-gray-100 sm:text-4xl md:text-5xl">
              Ehrvayn Rayven Olivera
            </h1>
          </div>
          <p className="intro-loader__fade intro-loader__delay-2 mt-3 font-mono text-[9px] uppercase tracking-[0.25em] text-gray-400 sm:text-[11px] sm:tracking-[0.3em]">
            AI Augmented Software Developer
          </p>
        </div>

        <div className="intro-loader__fade intro-loader__delay-2 px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="flex items-end justify-between gap-4">
            <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 sm:text-[10px]">
              Loading
            </span>
            <span className="font-display text-3xl leading-none font-light tracking-tight text-gray-100 tabular-nums sm:text-5xl">
              {String(progress).padStart(3, "0")}
            </span>
          </div>
          <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/10">
            <div
              className="h-full bg-gray-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default IntroLoader;
