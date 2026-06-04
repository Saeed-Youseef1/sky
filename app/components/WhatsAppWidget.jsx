"use client";
import { useState } from "react";
import { FaWhatsapp, FaPaperPlane, FaTimes } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa6";

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const phoneNumber = "966567000290";

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    setIsOpen(false);
    setMessage("");
  };

  return (
    <div
      className="fixed bottom-8 md:bottom-6 right-4 md:right-8 z-50 flex flex-col items-end  "
      dir="rtl"
    >
      <div
        className={`
          absolute bottom-20 right-0 w-80 bg-white rounded-md shadow-2xl overflow-hidden border border-gray-100 
          transition-all duration-300 origin-bottom-right
          ${isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}
        `}
      >
        <div className="bg-[#25D366] p-4 text-white flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <FaWhatsapp className="text-2xl" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">سكاي روكيت</h3>
            <p className="text-[10px] text-white/90">
              متصل الآن - نرد خلال دقائق
            </p>
          </div>
        </div>

        <div className="p-4 bg-[#e5ddd5] h-50 overflow-y-auto">
          <div className="bg-white p-2 rounded-lg rounded-tr-none text-xs text-gray-700 shadow-sm inline-block">
            أهلاً بك! كيف يمكننا مساعدتك اليوم؟
          </div>
        </div>

        <form
          onSubmit={handleSendMessage}
          className="p-3 bg-white flex gap-2 items-center"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="اكتب رسالتك..."
            className="flex-1 text-sm border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:border-[#25D366]"
          />
          <button
            type="submit"
            className="bg-[#25D366] text-white p-2 cursor-pointer rounded-full hover:bg-[#128C7E] transition-colors"
          >
            <FaPaperPlane className="text-sm " />
          </button>
        </form>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-400 cursor-pointer hover:bg-green-500 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group h-14 w-14 overflow-hidden"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <FaCommentDots
            className={`text-2xl transition-all duration-300 absolute ${isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
          />
          <FaTimes
            className={`text-2xl transition-all duration-300 absolute ${isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}
          />
        </div>
      </button>
    </div>
  );
};

export default WhatsAppWidget;
