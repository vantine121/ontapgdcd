import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { QUIZZES, TOPICS } from '../data/gdcd9Data';

export default function QuizMode({ selectedTopic, onCorrectAnswer, onWrongAnswer }) {
  const baseQuestions =
    selectedTopic === 'all'
      ? QUIZZES
      : QUIZZES.filter((q) => q.topicId === selectedTopic);

  const [questions, setQuestions] = useState(baseQuestions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongList, setWrongList] = useState([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setQuestions(baseQuestions);
    setCurrentIdx(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setWrongList([]);
    setFinished(false);
  }, [selectedTopic]);

  const currentQ = questions[currentIdx];
  const topic = TOPICS.find((t) => t.id === currentQ?.topicId);

  const handleCheck = () => {
    if (selectedOption === null || checked) return;
    setChecked(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((s) => s + 1);
      onCorrectAnswer(15);
    } else {
      setWrongList((prev) => [...prev, currentQ]);
      onWrongAnswer();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelectedOption(null);
    setChecked(false);
  };

  const handleRestart = (onlyWrong = false) => {
    const nextSet = onlyWrong && wrongList.length > 0 ? wrongList : baseQuestions;
    setQuestions(nextSet);
    setCurrentIdx(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setWrongList([]);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-[#E5E5E5] p-8 text-center space-y-5">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FFF4E0] border-2 border-[#FFD89B] flex items-center justify-center">
          <Trophy className="w-10 h-10 text-[#FF9600]" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#3C3C3C]">Hoàn thành bài trắc nghiệm!</h2>
          <p className="text-base font-bold text-[#777777] mt-1">
            Bạn trả lời đúng <span className="text-[#58CC02]">{score}/{questions.length}</span> câu ({percent}%)
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {wrongList.length > 0 && (
            <button
              type="button"
              onClick={() => handleRestart(true)}
              className="duo-btn px-5 py-3 rounded-2xl bg-[#FF9600] border-b-4 border-[#CC7800] text-white font-extrabold text-sm cursor-pointer"
            >
              Ôn lại {wrongList.length} câu sai
            </button>
          )}
          <button
            type="button"
            onClick={() => handleRestart(false)}
            className="duo-btn px-5 py-3 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Làm lại từ đầu
          </button>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;

  const progress = Math.round(((currentIdx + (checked ? 1 : 0)) / questions.length) * 100);
  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {/* Progress */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] px-4 py-2.5 flex items-center gap-3">
        <span className="text-xs sm:text-sm font-extrabold text-[#777777] shrink-0">
          Câu {currentIdx + 1}/{questions.length}
        </span>
        <div className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs sm:text-sm font-extrabold text-[#1CB0F6] shrink-0">
          Đúng: {score}
        </span>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
            style={{ backgroundColor: topic?.color || '#1CB0F6' }}
          >
            {topic?.emoji} {topic?.shortTitle}
          </span>
          <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F3F4F6] text-[#555555]">
            {currentQ.type === 'tf' ? 'Đúng / Sai' : 'Trắc nghiệm'}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-extrabold text-[#3C3C3C] leading-snug">
          {currentQ.question}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQ.correctIndex;

            let styleClass =
              'bg-white border-[#E5E5E5] text-[#3C3C3C] hover:bg-[#F7F9FC]';
            if (!checked && isSelected) {
              styleClass = 'bg-[#E5F7FF] border-[#1CB0F6] text-[#1899D6]';
            } else if (checked && isRightOption) {
              styleClass = 'bg-[#ECFCE5] border-[#58CC02] text-[#46A302]';
            } else if (checked && isSelected && !isRightOption) {
              styleClass = 'bg-[#FFECEC] border-[#FF4B4B] text-[#D92D20]';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={checked}
                onClick={() => setSelectedOption(idx)}
                className={`duo-btn w-full text-left p-3 rounded-2xl border-2 border-b-4 font-bold text-sm flex items-center gap-2.5 cursor-pointer disabled:cursor-default ${
                  currentQ.type === 'tf' ? 'justify-center py-4 text-base' : ''
                } ${styleClass}`}
              >
                <span className="w-6 h-6 rounded-lg border-2 border-current flex items-center justify-center text-xs font-black shrink-0">
                  {currentQ.type === 'tf' ? (idx === 0 ? 'Đ' : 'S') : idx + 1}
                </span>
                <span className={currentQ.type === 'tf' ? 'font-black' : 'flex-1 leading-snug'}>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action / Feedback */}
        {!checked ? (
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheck}
              className="duo-btn w-full sm:w-auto px-7 py-2.5 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm disabled:bg-[#E5E5E5] disabled:border-[#CCCCCC] disabled:text-[#AFAFAF] cursor-pointer disabled:cursor-not-allowed"
            >
              Kiểm tra
            </button>
          </div>
        ) : (
          <div
            className={`rounded-2xl p-3.5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              isCorrect
                ? 'bg-[#ECFCE5] border-[#89E219]'
                : 'bg-[#FFECEC] border-[#FF8F8F]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-[#FF4B4B] shrink-0 mt-0.5" />
              )}
              <div>
                <p
                  className={`font-black text-sm ${
                    isCorrect ? 'text-[#46A302]' : 'text-[#D92D20]'
                  }`}
                >
                  {isCorrect ? 'Chính xác! +15 XP' : 'Chưa đúng rồi!'}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#4B5563] mt-0.5">
                  {currentQ.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`duo-btn px-5 py-2.5 rounded-2xl border-b-4 text-white font-extrabold text-sm flex items-center justify-center gap-1.5 shrink-0 cursor-pointer ${
                isCorrect
                  ? 'bg-[#58CC02] border-[#46A302]'
                  : 'bg-[#FF4B4B] border-[#D92D20]'
              }`}
            >
              {currentIdx + 1 >= questions.length ? 'Xem kết quả' : 'Tiếp tục'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
