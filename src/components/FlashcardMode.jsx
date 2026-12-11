import { useEffect, useState } from 'react';
import { RotateCw, Check, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { FLASHCARDS, TOPICS } from '../data/gdcd9Data';

export default function FlashcardMode({ selectedTopic, onAddXp }) {
  const cards =
    selectedTopic === 'all'
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.topicId === selectedTopic);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [rememberedIds, setRememberedIds] = useState([]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [selectedTopic]);

  const currentCard = cards[index] || cards[0];
  const topic = TOPICS.find((t) => t.id === currentCard?.topicId);

  const handleNext = (remembered) => {
    if (remembered && currentCard && !rememberedIds.includes(currentCard.id)) {
      setRememberedIds((prev) => [...prev, currentCard.id]);
      onAddXp(10);
    }
    setFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const handlePrev = () => {
    setFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  if (!currentCard) return null;

  const progress = Math.round(((index + 1) / cards.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-3.5">
      {/* Progress bar */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] px-4 py-2.5 flex items-center gap-3">
        <span className="text-xs sm:text-sm font-extrabold text-[#777777] shrink-0">
          Thẻ {index + 1}/{cards.length}
        </span>
        <div className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs sm:text-sm font-extrabold text-[#58CC02] shrink-0">
          Đã nhớ: {rememberedIds.length}
        </span>
      </div>

      {/* 3D Flip Card */}
      <div
        className="perspective-1000 cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`relative w-full min-h-[220px] transition-transform duration-500 preserve-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-b-[6px] border-[#E5E5E5] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <span
                className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: topic?.color || '#1CB0F6' }}
              >
                {topic?.emoji} {topic?.shortTitle}
              </span>
              <span className="text-xs font-bold text-[#AFAFAF] flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" /> Chạm để lật
              </span>
            </div>

            <div className="my-auto py-4 text-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#AFAFAF] mb-2">
                Câu hỏi
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#3C3C3C] leading-snug">
                {currentCard.front}
              </h3>
            </div>

            <div className="text-center text-xs font-bold text-[#1CB0F6]">
              Nhấn vào thẻ để xem đáp án chuẩn đề cương
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#ECFCE5] rounded-3xl border-2 border-b-[6px] border-[#89E219] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#58CC02] text-white">
                Đáp án ghi nhớ
              </span>
              <span className="text-xs font-bold text-[#46A302] flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" /> Chạm để lật lại
              </span>
            </div>

            <div className="my-auto py-4 text-center">
              <p className="text-base sm:text-lg font-extrabold text-[#2B6500] whitespace-pre-line leading-relaxed">
                {currentCard.back}
              </p>
            </div>

            <div className="text-center text-xs font-bold text-[#46A302]">
              Chọn "Đã nhớ" bên dưới để nhận +10 XP
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrev}
          className="duo-btn px-4 py-3 rounded-2xl bg-white border-2 border-b-4 border-[#D4D4D4] text-[#555555] font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Trước
        </button>

        <div className="flex items-center gap-3 flex-1 justify-end">
          <button
            type="button"
            onClick={() => handleNext(false)}
            className="duo-btn px-5 py-3 rounded-2xl bg-[#FF9600] border-b-4 border-[#CC7800] text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Cần ôn lại
          </button>

          <button
            type="button"
            onClick={() => handleNext(true)}
            className="duo-btn px-5 py-3 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" /> Đã nhớ (+10 XP)
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => handleNext(false)}
          className="text-xs font-bold text-[#AFAFAF] hover:text-[#777777] flex items-center gap-1 cursor-pointer"
        >
          Bỏ qua thẻ này <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
