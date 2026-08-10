import React from "react";
import { Sparkles, Bot, CheckCircle } from "lucide-react";

interface AIAgronomistCardProps {
  advice: string | null;
  source?: string;
  isLoading: boolean;
  onClose: () => void;
}

export const AIAgronomistCard: React.FC<AIAgronomistCardProps> = ({ advice, source, isLoading, onClose }) => {
  if (!advice && !isLoading) return null;

  return (
    <div className="bg-[#1B4332] text-white rounded-[2rem] p-6 sm:p-8 shadow-md border border-[#2D6A4F] space-y-5 relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2D6A4F] pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-[#D4A373] text-[#1B4332] rounded-2xl font-bold">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <span>AI Agronomist Strategic Advisory</span>
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
            </h3>
            <p className="text-xs text-[#95D5B2] font-semibold">{source || "Gemini 3.6 Agricultural Advisory"}</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-xs text-[#95D5B2] hover:text-white bg-[#ffffff15] hover:bg-[#ffffff25] px-4 py-1.5 rounded-xl border border-[#ffffff20] transition-all font-bold"
        >
          Dismiss
        </button>
      </div>

      {isLoading ? (
        <div className="py-8 text-center space-y-3">
          <div className="w-8 h-8 border-3 border-[#D4A373] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#95D5B2] font-bold">Synthesizing soil, water, and pest management advisory...</p>
        </div>
      ) : (
        <div className="space-y-3 text-xs sm:text-sm text-[#D8F3DC] leading-relaxed">
          {advice?.split("\n\n").map((paragraph, idx) => (
            <div key={idx} className="bg-[#ffffff10] p-4 rounded-2xl border border-[#ffffff15] flex items-start space-x-3 backdrop-blur-xs">
              <CheckCircle className="w-4 h-4 text-[#D4A373] mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-medium text-white">{paragraph}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#D4A373] opacity-10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};
