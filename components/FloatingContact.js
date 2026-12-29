"use client";

import { useState } from "react";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options - appear when open */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white rounded-2xl shadow-2xl p-4 mb-2 min-w-[280px] border border-gray-100 animate-fade-in">
          <div className="space-y-3">
            {/* Phone */}
            <a
              href="tel:029331500"
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#F0F4F8] transition-all group"
            >
              <div className="w-12 h-12 bg-[#00a8e8] rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                📞
              </div>
              <div>
                <div className="text-[14px] font-[700] text-[#003d7a]">โทรหาเรา</div>
                <div className="text-[13px] text-[#666]">02-933-1500</div>
              </div>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/dynamiccomputerltd"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#F0F4F8] transition-all group"
            >
              <div className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                📘
              </div>
              <div>
                <div className="text-[14px] font-[700] text-[#003d7a]">Facebook</div>
                <div className="text-[13px] text-[#666]">ติดต่อผ่าน Facebook</div>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#00a8e8] rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center text-white text-2xl hover:scale-110 transition-all duration-300 hover:bg-[#0088cc]"
        aria-label="Contact Us"
      >
        {isOpen ? "✕" : "💬"}
      </button>
    </div>
  );
}
