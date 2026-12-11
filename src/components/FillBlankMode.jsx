import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Lightbulb } from 'lucide-react';
import { FILL_BLANKS, TOPICS } from '../data/gdcd9Data';

export default function FillBlankMode({ selectedTopic, onCorrectAnswer, onWrongAnswer }) {
  const items =
    selectedTopic === 'all'
      ? FILL_BLANKS
      : FILL_BLANKS.filter((f) => f.topicId === selectedTopic);

  const [idx, setIdx] = useState(0);
  const [pickedWord, setPickedWord] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIdx(0);
    setPickedWord(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }, [selectedTopic]);

  const current = items[idx];
  const topic = TOPICS.find((t) => t.id === current?.topicId);

  const handleCheck = () => {
    if (!pickedWord || checked) return;
    setChecked(true);
    if (pickedWord === current.answer) {
      setScore((s) => s + 1);
      onCorrectAnswer(15);
    } else {
      onWrongAnswer();
    }
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      setFinished(true);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
      return;
    }
    setIdx((i) => i + 1);
    setPickedWord(null);
    setChecked(false);
  };

  const handleRestart = () => {
    setIdx(0);
    setPickedWord(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-[#E5E5E5] p-8 text-center space-y-5">
        <div className="text-5xl">🧩</div>
        <h2 className="text-2xl font-black text-[#3C3C3C]">
          Hoàn thành phần Điền từ khóa!
        </h2>
        <p className="text-base font-bold text-[#777777]">
          Bạn hoàn thành chính xác{' '}
          <span className="text-[#58CC02]">
            {score}/{items.length}
          </span>{' '}
          câu.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="duo-btn px-6 py-3 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Luyện lại
        </button>
      </div>
    );
  }

  if (!current) return null;

  const isCorrect = pickedWord === current.answer;
  const progress = Math.round(((idx + (checked ? 1 : 0)) / items.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-3.5">
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] px-4 py-2.5 flex items-center gap-3">
        <span className="text-xs sm:text-sm font-extrabold text-[#777777] shrink-0">
          Câu {idx + 1}/{items.length}
        </span>
        <div className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FF9600] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs sm:text-sm font-extrabold text-[#58CC02] shrink-0">
          Đúng: {score}
        </span>
      </div>

      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: topic?.color || '#FF9600' }}
          >
            {topic?.emoji} {topic?.shortTitle}
          </span>
          <span className="text-xs font-bold text-[#777777] flex items-center gap-1">
            <Lightbulb className="w-4 h-4 text-[#FF9600]" /> {current.hint}
          </span>
        </div>

        {/* Sentence with blank */}
        <div className="p-5 rounded-2xl bg-[#F7F9FC] border-2 border-[#EEEEEE] text-lg sm:text-xl font-extrabold text-[#3C3C3C] leading-relaxed">
          <span>{current.before}</span>
          <button
            type="button"
            disabled={checked}
            onClick={() => setPickedWord(null)}
            className={`inline-block mx-1 px-3 py-1 rounded-xl border-b-4 transition-colors align-baseline ${
              pickedWord
                ? checked
                  ? isCorrect
                    ? 'bg-[#ECFCE5] border-[#58CC02] text-[#46A302]'
                    : 'bg-[#FFECEC] border-[#FF4B4B] text-[#D92D20]'
                  : 'bg-[#E5F7FF] border-[#1CB0F6] text-[#1899D6] cursor-pointer'
                : 'bg-white border-[#CCCCCC] text-[#AFAFAF] min-w-[140px]'
            }`}
          >
            {pickedWord || '_______'}
          </button>
          <span>{current.after}</span>
        </div>

        {/* Word Bank */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#AFAFAF] mb-3">
            Chọn cụm từ phù hợp:
          </p>
          <div className="flex flex-wrap gap-3">
            {current.wordBank.map((word) => {
              const selected = pickedWord === word;
              return (
                <button
                  key={word}
                  type="button"
                  disabled={checked}
                  onClick={() => setPickedWord(word)}
                  className={`duo-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm cursor-pointer disabled:cursor-default ${
                    selected
                      ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                      : 'bg-white border-[#D4D4D4] text-[#3C3C3C] hover:bg-[#F7F9FC]'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {!checked ? (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={!pickedWord}
              onClick={handleCheck}
              className="duo-btn px-7 py-3 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm disabled:bg-[#E5E5E5] disabled:border-[#CCCCCC] disabled:text-[#AFAFAF] cursor-pointer disabled:cursor-not-allowed"
            >
              Kiểm tra
            </button>
          </div>
        ) : (
          <div
            className={`rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isCorrect
                ? 'bg-[#ECFCE5] border-[#89E219]'
                : 'bg-[#FFECEC] border-[#FF8F8F]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-[#58CC02] shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-[#FF4B4B] shrink-0" />
              )}
              <div>
                <p
                  className={`font-black text-base ${
                    isCorrect ? 'text-[#46A302]' : 'text-[#D92D20]'
                  }`}
                >
                  {isCorrect ? 'Chuẩn xác! +15 XP' : `Đáp án đúng: "${current.answer}"`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`duo-btn px-6 py-3 rounded-2xl border-b-4 text-white font-extrabold text-sm flex items-center gap-2 shrink-0 cursor-pointer ${
                isCorrect
                  ? 'bg-[#58CC02] border-[#46A302]'
                  : 'bg-[#FF4B4B] border-[#D92D20]'
              }`}
            >
              {idx + 1 >= items.length ? 'Hoàn thành' : 'Tiếp tục'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
