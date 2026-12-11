import { Flame, Sparkles, RotateCcw, GraduationCap } from 'lucide-react';

export default function TopBar({ xp, streak, onResetProgress }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b-2 border-[#E5E5E5]">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] flex items-center justify-center text-white shadow-sm">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#3C3C3C] leading-tight">
              GDCD 9 • Cuối Kì I
            </h1>
            <p className="text-xs sm:text-sm font-bold text-[#777777]">
              TH&amp;THCS Đông Hải 2 • GV: Nguyễn Thị Thúy Hằng
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4E0] border-2 border-[#FFD89B] text-[#FF9600] font-extrabold text-sm"
            title="Chuỗi trả lời đúng liên tiếp"
          >
            <Flame className="w-4 h-4 fill-[#FF9600]" />
            <span>{streak}</span>
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E5F7FF] border-2 border-[#B8E6FE] text-[#1CB0F6] font-extrabold text-sm"
            title="Điểm kinh nghiệm tích lũy"
          >
            <Sparkles className="w-4 h-4 fill-[#1CB0F6]" />
            <span>{xp} XP</span>
          </div>

          <button
            type="button"
            onClick={onResetProgress}
            className="p-2 rounded-xl border-2 border-[#E5E5E5] text-[#777777] hover:bg-[#F7F7F7] hover:text-[#3C3C3C] transition-colors cursor-pointer"
            title="Làm mới tiến độ"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
