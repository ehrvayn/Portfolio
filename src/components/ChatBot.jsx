"use client";

import { useState, useRef, useEffect } from "react";
import { useDarkMode } from "../context/DarkmodeProvider";
import profilePic from "../assets/img/originalProfilePicture.png";
import { BiSolidMessageDots } from "react-icons/bi";
import { BiX } from "react-icons/bi";

function ChatBot() {
  const welcomeMessage = {
    role: "bot",
    text: "Hello! I'm Ehrvayn a passionate developer always looking to grow and connect. Feel free to ask me anything, I'm happy to chat! ",
  };

  const [open, setOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [hasBeenOpened, setHasBeenOpened] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { darkMode } = useDarkMode();

  const latestChat = useRef(null);

  useEffect(() => {
    if (!hasBeenOpened && !open) {
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [hasBeenOpened, open]);

  useEffect(() => {
    latestChat.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleToggleChat = () => {
    if (!open) {
      setHasBeenOpened(true);
      setShowBanner(false);
    }
    setOpen(!open);
  };

  const sendMessage = async () => {
    const message = input.trim();
    if (!message || loading) return;

    const userMessage = { role: "user", text: message };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || "Chat request failed");
      }
      const botMessage = {
        role: "bot",
        text: result.text,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            error?.message && error.message !== "Chat request failed"
              ? error.message
              : "Something went wrong. Try again!",
        },
      ]);
    }
    setLoading(false);
  };

  return (
    <>
      {open && (
        <div
          className={`fixed bottom-24 right-4 md:right-6 w-[90%] sm:max-w-sm md:w-auto h-[60vh] max-h-[500px] rounded-xl shadow-xl z-50 flex flex-col ${darkMode ? "bg-[#3e3e3e] text-white" : "border border-gray-200 bg-white"}`}
        >
          <div
            className={`${darkMode ? "bg-[#272727] text-white border-b border-gray-700" : "bg-white text-black border-b border-gray-200"} p-4 flex justify-between items-center`}
          >
            <span className="font-semibold gap-3 flex items-center">
              <img
                className="h-10 w-10 rounded-full object-cover border border-gray-300"
                src={profilePic.src}
                alt=""
              />
              <div className="flex flex-col">
                <span className="text-sm sm:text-base">
                  Ehrvayn Rayven Olivera
                </span>
                <span className="flex items-center gap-1 text-xs font-normal">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                  Online
                </span>
              </div>
            </span>
            <button onClick={() => setOpen(false)} className="cursor-pointer">
              ✕
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                {msg.role === "bot" && (
                  <div className="flex items-center gap-1 mb-1">
                    <img
                      src={profilePic.src}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover border-1 border-gray-300"
                    />
                    <span
                      className={`text-xs font-semibold ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                      Ehrvayn
                    </span>
                  </div>
                )}
                <div
                  className={`whitespace-pre-wrap break-words text-sm px-3 py-2 rounded-lg max-w-[80%] ${
                    msg.role === "user"
                      ? darkMode
                        ? "bg-white text-black"
                        : "bg-[#2e2e2e] text-white"
                      : darkMode
                        ? "bg-[#2e2e2e]"
                        : "bg-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div
                className={`text-sm px-3 py-2 rounded-lg max-w-[80%] self-start ${darkMode ? "bg-[#3e3e3e]" : "bg-gray-100"}`}
              >
                Typing...
              </div>
            )}
            <div ref={latestChat}></div>
          </div>

          <div
            className={`${darkMode ? "bg-[#272727] text-white border-b border-gray-700" : "bg-white text-black border-b border-gray-200"} p-3 border-t flex gap-2`}
          >
            <input
              type="text"
              value={input}
              maxLength={1000}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className={`flex-1 rounded-lg px-3 py-2 text-sm outline-none border ${darkMode ? "bg-[#3e3e3e] border-gray-600 text-white" : "border-gray-300"}`}
            />
            <i
              onClick={sendMessage}
              className={`${!darkMode ? "text-gray-900" : "text-gray-200"} active:scale-80 active:opacity-70 cursor-pointer px-1 bi bi-send-fill text-[25px] md:text-[30px]`}
            ></i>
          </div>
        </div>
      )}

      {showBanner && !open && !hasBeenOpened && (
        <div
          className={`fixed bottom-19 right-3 sm:bottom-24 sm:right-6 px-4 py-2 shadow-lg animate-bounce z-50 text-xs sm:text-sm font-medium flex items-center gap-2
            ${darkMode ? "bg-white text-black" : "bg-[#3e3e3e] text-white"}`}
        >
          <button
            className="text-lg cursor-pointer border absolute -left-3 bg-red-500 -top-3 "
            onClick={() => setShowBanner(false)}
          >
            <BiX size={20} />
          </button>

          Hey there! Wanna chat?
          <div
            className={`absolute -bottom-2 right-6 w-4 h-4 rotate-45 ${darkMode ? "bg-white" : "bg-[#3e3e3e]"}`}
          ></div>
        </div>
      )}

      <button
        onClick={handleToggleChat}
        className={`fixed bottom-6 right-6 w-9 h-9 sm:w-12 sm:h-12 ${darkMode ? "bg-white hover:bg-gray-200 text-black" : "bg-[#3e3e3e] hover:bg-gray-600 text-white"}  shadow-lg flex items-center justify-center text-2xl cursor-pointer z-50 transition-all duration-300`}
      >
        {open ? "✕" : <BiSolidMessageDots className="w-auto h-7 sm:h-10" />}
      </button>
    </>
  );
}

export default ChatBot;
