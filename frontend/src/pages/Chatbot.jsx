import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaRobot, FaPaperPlane, FaUser } from "react-icons/fa";
import { useLanguage } from "../contexts/LanguageContext";

const Chatbot = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: t(
        "Hello! 🌱 I'm your farming advisor. I specialize ONLY in farming and agriculture. Ask me about crops, soil, irrigation, pest control, fertilizers, or farming practices!"
      ),
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Chat window reference for auto-scrolling
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  // Format message text (remove markdown bold, preserve line breaks)
  const formatMessage = (text) => {
    if (!text) return "";
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const cleaned = escaped.replace(/\*\*(.+?)\*\*/g, "$1");

    return cleaned.replace(/\n/g, "<br />");
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "/api/chatbot/advisory",
        {
          query: input,
          cropName: "general",
          location: "India",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const botMessage = {
        id: messages.length + 2,
        text: response.data.advice || "No response from server.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, I encountered an error. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      // Focus back on input after sending
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed inset-0 top-[64px] overflow-hidden px-4 py-6 animate-fadeIn">
      {/* ChatGPT-like Container */}
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        {/* Chat Container with Sticky Header */}
        <div className="bg-bg-secondary rounded-2xl shadow-lg border border-glass-border overflow-hidden flex flex-col flex-1">
          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-slate-900 border-b border-slate-700 px-6 py-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow-purple">
                <FaRobot className="text-white text-xl" />
              </div>
              <div className="text-center">
                <h1 className="text-xl font-bold text-gradient">
                  {t("Farming Advisor")}
                </h1>
                <p className="text-xs text-text-secondary">
                  {t("Ask me anything about farming and agriculture")}
                </p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-6 space-y-6"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(168, 85, 247, 0.5) transparent",
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                } animate-slideUp`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    msg.sender === "user"
                      ? "bg-gradient-primary shadow-glow-purple"
                      : "bg-slate-700"
                  }`}
                >
                  {msg.sender === "user" ? (
                    <FaUser className="text-white text-sm" />
                  ) : (
                    <FaRobot className="text-purple-400 text-sm" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`flex-1 max-w-[85%] ${
                    msg.sender === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block px-4 py-3 rounded-2xl ${
                      msg.sender === "user"
                        ? "bg-gradient-primary text-white shadow-md"
                        : "bg-slate-800 text-slate-100 border border-slate-700"
                    }`}
                  >
                    <p
                      className="text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: formatMessage(msg.text),
                      }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1 px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex gap-3 animate-slideUp">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                  <FaRobot className="text-purple-400 text-sm" />
                </div>
                <div className="bg-slate-800 text-slate-100 border border-slate-700 px-4 py-3 rounded-2xl">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area - Fixed at Bottom */}
          <div className="border-t border-slate-700 bg-slate-900 p-4">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={t("Ask about farming, crops, pests, fertilizers...")}
                  disabled={loading}
                  className="w-full px-4 py-3 pr-12 bg-slate-800 text-white border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontSize: "14px" }}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="flex-shrink-0 w-12 h-12 bg-gradient-primary text-white rounded-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center shadow-glow-purple transition-all duration-200"
                aria-label="Send message"
              >
                <FaPaperPlane className="text-lg" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              {t("Press Enter to send • Shift + Enter for new line")}
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-3 text-center">
          <p className="text-xs text-slate-500">
            {t("Specialized in farming and agriculture only")} 🌱
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
