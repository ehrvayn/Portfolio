"use client";

import ProfilePic from "../../assets/img/originalProfilePicture.png";
import Halftone from "../Halftone";
import { useDarkMode } from "../../context/DarkmodeProvider";
import { useRef, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import ThemeToggle from "../ThemeToggle";

function Container1() {
  const { darkMode } = useDarkMode();
  const videoRef = useRef(null);
  const [isHovered, setIshovered] = useState(false);
  const handleMouseEnter = () => {
    if (videoRef.current) {
      setIshovered(true);
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIshovered(false);
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <main className="flex items-center justify-center w-full">
      <div className="flex flex-col md:flex-row md:gap-5 items-center w-full">
        <div className="flex-shrink-0 w-full sm:w-auto flex justify-center sm:justify-start">
          <div
            className={`relative group p-2 overflow-hidden cursor-pointer rounded-md`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Halftone
              src={ProfilePic.src}
              cell={9}
              gamma={10}
              levels={[0, 0.4]}
              dotScale={0.9}
              intensity={0.3}
              photoOpacity={1}
              background="transparent"
              dotColor={"rgba(255,255,255,0.80)"}
              className={`relative h-36 w-36 sm:h-30 sm:w-30 md:h-40 md:w-40 lg:h-50 lg:w-50 xl:h-60 xl:w-60 border transition-opacity duration-300 group-hover:opacity-0 ${isHovered && "border-transparent"} ${
                darkMode ? " border-gray-500/40" : " border-gray-500/40 "
              }`}
            />

            <video
              ref={videoRef}
              src={darkMode ? "/videos/AnimeDark.mp4" : "/videos/AnimeLight.mp4"}
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
          </div>
        </div>

        <div className="flex flex-col items-center md:items-start w-full sm:flex-1 gap-2 sm:gap-3">
          <h1 className="font-display font-light text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-3xl 2xl:text-4xl text-center sm:text-left leading-tight">
            Ehrvayn Rayven Olivera
          </h1>
          <p
            className={`text-[9px] sm:text-[10px] md:text-[11px] lg:text-[15px] font-mono uppercase tracking-[0.25em] sm:tracking-[0.3em] ${
              darkMode ? "text-gray-200" : "text-gray-900"
            }`}
          >
            AI Augmented Software Developer
          </p>

          <div
            className={`flex items-center gap-1 text-[10px] sm:text-[11px] md:text-[14px] ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            <FaLocationDot />
            <span>Naga City, Camarines Sur, Philippines</span>
          </div>

          <div className="flex flex-row gap-3 w-[70%] sm:w-max pt-3 sm:pt-4 items-center sm:items-start">
            <a
              href="Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto px-5 py-2.5 text-center text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg ${
                darkMode
                  ? "bg-gray-200 text-gray-900 hover:bg-gray-100"
                  : "bg-gray-900 text-gray-100 hover:bg-gray-700"
              }`}
            >
              GET CV
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&to=ehrvayn@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto px-5 py-2.5 text-center text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase border transition-all duration-300 hover:scale-105 active:scale-95 ${
                darkMode
                  ? "border-gray-500 text-gray-200 hover:bg-gray-500/15"
                  : "border-gray-400 text-gray-800 hover:bg-gray-400/15"
              }`}
            >
              EMAIL ME
            </a>
          </div>
        </div>
        <div className="pt-2 md:self-start self-center lg:pt-10">
          <ThemeToggle />
        </div>
      </div>
    </main>
  );
}

export default Container1;
