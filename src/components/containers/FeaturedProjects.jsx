"use client";

import { useDarkMode } from "../../context/DarkmodeProvider";
import { useEffect, useRef, useState } from "react";
import NavsumaroImg from "../../assets/img/NavSumaroImg.png";
import TechHubImg from "../../assets/img/TechHubImg.png";
import PortfolioImg from "../../assets/img/PortfolioImg.png";
import InterviewSparkImg from "../../assets/img/InterviewSparkImg.png";
import StartSmartImg from "../../assets/img/StartSmartImg.png";
import MochikuImg from "../../assets/img/Mochiku-Img.png";

const projects = [
    {
      name: "Mochiku",
      description:
        "An offline-first mobile app that turns photos of bills, receipts, and notices into structured, reviewable data. A vision-AI backend extracts each item's title, category, and deadline with a confidence score per field, flagging low-confidence results for review instead of silently trusting them. Deadline items require confirmation before a local reminder is scheduled; the rest auto-files into a photo grid, filterable by category. Photos save instantly to on-device SQLite regardless of connectivity, and failed uploads retry automatically once the device is back online.",
      code: "https://github.com/ehrvayn/mochiku",
      image: MochikuImg,
      tech: [
        "TypeScript",
        "React Native",
        "Expo",
        "NativeWind",
        "Node.js",
        "SQLite",
        "Groq AI",
      ],
    },
    {
      name: "TechHub",
      description:
        "TechHub is a full end-to-end e-commerce architecture, built from the database schema up through a layered backend to a complete customer storefront and admin back office. Customers browse products, manage a cart, check out, track real-time order status, and leave verified purchase reviews. Admins get a live dashboard with revenue analytics, order and inventory management, customer insights, and sales reports, all backed by real-time notifications via server-sent events. Authentication runs through Auth0 with role-based access control separating customer and admin experiences across every layer of the stack.",
      link: "techhub-shop.vercel.app",
      code: "github.com/ehrvayn/TechHub",
      image: TechHubImg,
      tech: [
        "TypeScript",
        "Next.js",
        "React",
        "Tailwind",
        "Postgres",
        "Auth0",
        "Groq AI",
      ],
    },
    {
      name: "InterviewSpark",
      description:
        "InterviewSpark is an AI-powered interview coaching platform that simulates real-world technical and behavioral interviews. Get instant AI-driven feedback on every answer with detailed scoring across 6 performance metrics: clarity, confidence, relevance, communication, conciseness, and technical depth. Track your progress with an analytics dashboard that visualizes your improvement over time, identifies skill gaps, and provides actionable insights. Perfect for job seekers preparing for interviews at top tech companies.",
      link: "interview-spark.vercel.app",
      code: "github.com/ehrvayn/InterviewSpark",
      image: InterviewSparkImg,
      tech: [
        "Groq AI",
        "TypeScript",
        "React",
        "Tailwind",
        "Next.js",
        "Postgres",
        "OAuth",
      ],
    },
    {
      name: "StartSmart",
      description:
        "StartSmart is an AI-powered business idea analyzer that breaks down any concept into a full viability report no sign-up needed. Just type your idea and instantly get a viability score, startup cost breakdown, launch timeline, market and risk assessment, and a legal compliance checklist. Plus, an AI chatbot that knows your idea and can answer any follow-up questions. Turn your idea into a roadmap in seconds.",
      link: "startsmartgo.vercel.app",
      code: "github.com/ehrvayn/StartSmart",
      image: StartSmartImg,
      tech: ["Groq AI", "TypeScript", "React", "Tailwind", "Next.js"],
    },
    {
      name: "My Portfolio",
      description:
        "My Portfolio showcases my full-stack development work with a clean, responsive design highlighting my projects, certifications, and technical skills. It features an AI-powered chatbot built with Groq API integration, demonstrating my ability to create engaging interfaces and implement advanced technologies.",
      link: "ehrvayn.vercel.app",
      code: "github.com/ehrvayn/Portfolio",
      image: PortfolioImg,
      tech: ["Groq AI", "JavaScript", "React", "Tailwind"],
    },
    // {
    //   name: "NavSumaro",
    //   description:
    //     "NavSumaro is the all-in-one student platform that replaces multiple fragmented campus tools. Access a verified academic Q&A forum, secure peer-to-peer marketplace for textbooks and supplies, and built-in collaboration tools all powered by institutional email verification for trust and safety. Connect with real classmates, buy and sell with confidence, and get academic help from verified students in your university community.",
    //   link: "navsumaro.vercel.app",
    //   code: "github.com/ehrvayn/navSumaro",
    //   image: NavsumaroImg,
    //   tech: [
    //     "TypeScript",
    //     "React",
    //     "Tailwind",
    //     "Node.js",
    //     "ExpressJS",
    //     "Postgres",
    //   ],
    // },
  ];

const slideCount = projects.length;

function FeaturedProjects() {
  const { darkMode } = useDarkMode();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const trackRef = useRef(null);
  const programmaticScrollRef = useRef(false);
  const scrollSettleTimerRef = useRef(null);

  const updateIndex = (index) => {
    if (index === currentIndexRef.current) return;
    currentIndexRef.current = index;
    setCurrentIndex(index);
  };

  const stopProgrammaticScroll = () => {
    programmaticScrollRef.current = false;
    if (scrollSettleTimerRef.current) {
      clearTimeout(scrollSettleTimerRef.current);
      scrollSettleTimerRef.current = null;
    }
  };

  const handleScroll = () => {
    if (programmaticScrollRef.current) return;

    const track = trackRef.current;
    if (!track || track.children.length < 2) return;

    const slides = track.children;
    const step = slides[1].offsetLeft - slides[0].offsetLeft;
    if (!step) return;

    const nextIndex = Math.min(
      slideCount - 1,
      Math.max(0, Math.round(track.scrollLeft / step)),
    );
    updateIndex(nextIndex);
  };

  const goToSlide = (index) => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;

    const nextIndex = Math.min(slideCount - 1, Math.max(0, index));
    const slides = track.children;
    const step = slides[1].offsetLeft - slides[0].offsetLeft;
    if (!step) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    updateIndex(nextIndex);

    if (prefersReducedMotion) {
      stopProgrammaticScroll();
      track.scrollTo({ left: nextIndex * step, behavior: "auto" });
      return;
    }

    programmaticScrollRef.current = true;
    if (scrollSettleTimerRef.current) {
      clearTimeout(scrollSettleTimerRef.current);
    }
    scrollSettleTimerRef.current = setTimeout(
      stopProgrammaticScroll,
      1000,
    );
    track.scrollTo({ left: nextIndex * step, behavior: "smooth" });
  };

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentIndexRef.current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentIndexRef.current + 1);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let lastWidth = track.clientWidth;
    const observer = new ResizeObserver(() => {
      if (track.clientWidth === lastWidth) return;
      lastWidth = track.clientWidth;

      const slides = track.children;
      if (slides.length < 2) return;
      const step = slides[1].offsetLeft - slides[0].offsetLeft;
      track.scrollTo({ left: currentIndexRef.current * step, behavior: "auto" });
    });

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScrollEnd = () => {
      if (!programmaticScrollRef.current) return;
      stopProgrammaticScroll();

      const slides = track.children;
      if (slides.length < 2) return;
      const step = slides[1].offsetLeft - slides[0].offsetLeft;
      if (!step) return;

      const settledIndex = Math.min(
        slideCount - 1,
        Math.max(0, Math.round(track.scrollLeft / step)),
      );
      updateIndex(settledIndex);
    };

    const cancelProgrammaticScroll = () => {
      if (programmaticScrollRef.current) stopProgrammaticScroll();
    };

    track.addEventListener("scrollend", handleScrollEnd);
    track.addEventListener("pointerdown", cancelProgrammaticScroll);
    track.addEventListener("touchstart", cancelProgrammaticScroll, {
      passive: true,
    });
    track.addEventListener("wheel", cancelProgrammaticScroll, {
      passive: true,
    });

    return () => {
      stopProgrammaticScroll();
      track.removeEventListener("scrollend", handleScrollEnd);
      track.removeEventListener("pointerdown", cancelProgrammaticScroll);
      track.removeEventListener("touchstart", cancelProgrammaticScroll);
      track.removeEventListener("wheel", cancelProgrammaticScroll);
    };
  }, []);

  const focusRingClass = darkMode
    ? "focus-visible:outline-gray-200"
    : "focus-visible:outline-gray-900";

  const navButtonClass = (disabled) =>
    `w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRingClass} ${
      darkMode
        ? "bg-gray-500/10 border-gray-600/30 text-gray-200"
        : "bg-gray-100 border-gray-300 text-gray-900"
    } ${
      disabled
        ? "opacity-35 cursor-not-allowed"
        : `cursor-pointer ${darkMode ? "hover:bg-gray-500/20" : "hover:bg-gray-200"}`
    }`;

  return (
    <section
      className={`w-full backdrop-blur-sm border flex flex-col gap-5 py-4 px-3 sm:py-6 sm:px-6 ${
        darkMode
          ? "bg-[#17171a] border-gray-500/40 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-white border-gray-500/40 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      }`}
    >
      <header className="flex items-center justify-between gap-2 sm:gap-3">
        <h2
          className={`text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl  uppercase font-mono font-bold tracking-tight whitespace-nowrap ${darkMode ? "text-gray-200" : "text-gray-900"}`}
        >
          Featured Projects
        </h2>

        <div className="flex items-center gap-2 shrink-0">
          <span
            aria-live="polite"
            className={`font-mono text-[10px] sm:text-[11px] tabular-nums ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(slideCount).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => goToSlide(currentIndexRef.current - 1)}
            disabled={currentIndex === 0}
            aria-label="Previous project"
            aria-controls="featured-projects-carousel"
            className={navButtonClass(currentIndex === 0)}
          >
            <i className="bi bi-arrow-left text-sm" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(currentIndexRef.current + 1)}
            disabled={currentIndex === slideCount - 1}
            aria-label="Next project"
            aria-controls="featured-projects-carousel"
            className={navButtonClass(currentIndex === slideCount - 1)}
          >
            <i className="bi bi-arrow-right text-sm" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={trackRef}
        id="featured-projects-carousel"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        className={`flex gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory no-scrollbar focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRingClass}`}
      >
        {projects.map((project, index) => (
          <article
            key={project.name}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideCount}: ${project.name}`}
            className={`w-full shrink-0 snap-start snap-always border flex items-center p p-5 transition-all duration-200 ${
              darkMode
                ? "bg-[#212124] border-gray-700 hover:border-gray-500"
                : "bg-gray-50 border-gray-200 hover:border-gray-400"
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div
                className={`w-full sm:w-1/2 lg:w-2/5 h-56 sm:h-64 lg:h-70 p-3 rounded flex-shrink-0 overflow-hidden ${
                  darkMode ? "bg-black/40" : "bg-gray-100"
                } flex items-center justify-center`}
              >
                <img
                  src={project.image.src}
                  alt={project.name}
                  className={`h-full object-contain transition-transform duration-500 ${
                    hoveredIndex === index ? "scale-110" : "scale-100"
                  }`}
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>

              <div className="flex flex-col gap-3 flex-1 min-w-0">
                <div>
                  <h3
                    className={`text-base sm:text-lg md:text-lg lg:text-lg xl:text-xl  font-bold mb-2 ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                  >
                    {project.name}
                  </h3>
                  <p
                    className={`text-sm text-justify leading-relaxed ${
                      expandedIndex === index
                        ? ""
                        : "line-clamp-3 sm:line-clamp-none"
                    } ${darkMode ? "text-gray-200" : "text-gray-900"}`}
                  >
                    {project.description}
                  </p>

                  {/* toggle only where the text is actually clamped */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                    aria-expanded={expandedIndex === index}
                    className={`mt-2 sm:hidden inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.15em] transition-colors ${
                      darkMode
                        ? "text-gray-300 hover:text-gray-100"
                        : "text-gray-700 hover:text-gray-900"
                    }`}
                  >
                    {expandedIndex === index ? "View Less" : "View Details"}
                    <i
                      className={`bi bi-chevron-${
                        expandedIndex === index ? "up" : "down"
                      } transition-transform`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech?.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs px-2.5 py-1 font-medium ${
                        darkMode
                          ? "bg-gray-500/10 hover:bg-gray-500/20 border border-gray-600/30 text-gray-200"
                          : "bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-800"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 items-center pt-2 text-sm">
                  {project.link && (
                    <a
                      href={`https://${project.link}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-semibold transition-colors ${
                        darkMode
                          ? "text-gray-200 hover:text-gray-100"
                          : "text-gray-900 hover:text-gray-700"
                      }`}
                    >
                      View Project <i className="bi bi-arrow-up-right ml-1" />
                    </a>
                  )}
                  {project.code && (
                    <>
                      <span
                        className={darkMode ? "text-gray-500" : "text-gray-400"}
                      >
                        |
                      </span>
                      <a
                        href={`https://${project.code}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`font-semibold transition-colors ${
                          darkMode
                            ? "text-gray-200 hover:text-gray-100"
                            : "text-gray-900 hover:text-gray-700"
                        }`}
                      >
                        View Code <i className="bi bi-arrow-up-right ml-1" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        className="flex items-center justify-center"
        role="group"
        aria-label="Choose project"
      >
        {projects.map((project, index) => (
          <button
            key={project.name}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to project ${index + 1}: ${project.name}`}
            aria-current={currentIndex === index ? "true" : undefined}
            className={`flex h-11 w-9 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${focusRingClass}`}
          >
            <span
              className={`block h-1.5 transition-all duration-300 ${
                currentIndex === index
                  ? `w-6 ${darkMode ? "bg-gray-200" : "bg-gray-900"}`
                  : `w-2.5 ${darkMode ? "bg-gray-600 hover:bg-gray-400" : "bg-gray-300 hover:bg-gray-500"}`
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;
