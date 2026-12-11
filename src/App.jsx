import { useEffect, useState } from 'react';
import { BookOpen, Layers, HelpCircle, Scale, Puzzle, GripHorizontal } from 'lucide-react';
import { TOPICS } from './data/gdcd9Data';
import TopBar from './components/TopBar';
import SummaryMode from './components/SummaryMode';
import FlashcardMode from './components/FlashcardMode';
import QuizMode from './components/QuizMode';
import DragMatchMode from './components/DragMatchMode';
import SituationMode from './components/SituationMode';
import FillBlankMode from './components/FillBlankMode';

const MODES = [
  { id: 'summary', label: 'Sổ tay', icon: BookOpen, color: '#58CC02', dark: '#46A302' },
  { id: 'flashcard', label: 'Thẻ nhớ', icon: Layers, color: '#1CB0F6', dark: '#1899D6' },
  { id: 'quiz', label: 'Trắc nghiệm', icon: HelpCircle, color: '#FF9600', dark: '#CC7800' },
  { id: 'drag', label: 'Kéo thả', icon: GripHorizontal, color: '#00CD9C', dark: '#00A37C' },
  { id: 'situation', label: 'Tình huống', icon: Scale, color: '#CE82FF', dark: '#A855F7' },
  { id: 'fill', label: 'Điền từ', icon: Puzzle, color: '#FF4B4B', dark: '#D92D20' },
];

const STORAGE_KEY = 'gdcd9_review_progress_v1';

export default function App() {
  const [mode, setMode] = useState('summary');
  const [selectedTopic, setSelectedTopic] = useState('all');

  const [xp, setXp] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.xp || 0;
    } catch {
      return 0;
    }
  });

  const [streak, setStreak] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.streak || 0;
    } catch {
      return 0;
    }
  });

  const [masteredTopics, setMasteredTopics] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.masteredTopics || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ xp, streak, masteredTopics })
    );
  }, [xp, streak, masteredTopics]);

  const handleCorrectAnswer = (points) => {
    setXp((prev) => prev + points);
    setStreak((prev) => prev + 1);
  };

  const handleWrongAnswer = () => {
    setStreak(0);
  };

  const handleAddXp = (points) => {
    setXp((prev) => prev + points);
  };

  const handleToggleMastered = (topicId) => {
    setMasteredTopics((prev) => {
      if (prev.includes(topicId)) {
        return prev.filter((id) => id !== topicId);
      }
      setXp((x) => x + 20);
      return [...prev, topicId];
    });
  };

  const handleResetProgress = () => {
    setXp(0);
    setStreak(0);
    setMasteredTopics([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] pb-20 md:pb-0">
      <TopBar xp={xp} streak={streak} onResetProgress={handleResetProgress} />

      {/* Mobile Topic Filter Bar (horizontal scroll, compact) */}
      <div className="md:hidden bg-white border-b-2 border-[#E5E5E5] px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => setSelectedTopic('all')}
          className={`px-3 py-1 rounded-full font-extrabold text-xs shrink-0 border transition-colors ${
            selectedTopic === 'all'
              ? 'bg-[#3C3C3C] border-[#3C3C3C] text-white'
              : 'bg-[#F7F9FC] border-[#E5E5E5] text-[#555555]'
          }`}
        >
          🌟 Tất cả
        </button>
        {TOPICS.map((t) => {
          const active = selectedTopic === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTopic(t.id)}
              style={
                active
                  ? { backgroundColor: t.color, borderColor: t.color }
                  : undefined
              }
              className={`px-3 py-1 rounded-full font-extrabold text-xs shrink-0 border transition-colors ${
                active
                  ? 'text-white'
                  : 'bg-[#F7F9FC] border-[#E5E5E5] text-[#555555]'
              }`}
            >
              {t.emoji} {t.code}. {t.shortTitle}
            </button>
          );
        })}
      </div>

      <div className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-col md:flex-row gap-4 items-start">
        {/* Desktop Vertical Sidebar */}
        <aside className="hidden md:block w-56 shrink-0 sticky top-18 space-y-3">
          <nav className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-2 flex flex-col gap-1.5">
            <p className="px-2 pt-0.5 text-[10px] font-black uppercase tracking-wider text-[#AFAFAF]">
              Chế độ ôn tập
            </p>
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  style={
                    active
                      ? { backgroundColor: m.color, borderBottomColor: m.dark }
                      : undefined
                  }
                  className={`duo-btn w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl font-extrabold text-sm border-2 border-b-4 cursor-pointer text-left ${
                    active
                      ? 'text-white border-transparent'
                      : 'bg-white border-[#E5E5E5] text-[#555555] hover:bg-[#F7F7F7]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Topic Filter */}
          <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-2 flex flex-col gap-1">
            <p className="px-2 pt-0.5 text-[10px] font-black uppercase tracking-wider text-[#AFAFAF]">
              Lọc theo chủ đề
            </p>
            <button
              type="button"
              onClick={() => setSelectedTopic('all')}
              className={`w-full text-left px-2.5 py-1.5 rounded-xl font-extrabold text-xs border-2 transition-colors cursor-pointer ${
                selectedTopic === 'all'
                  ? 'bg-[#3C3C3C] border-[#3C3C3C] text-white'
                  : 'bg-white border-transparent text-[#555555] hover:bg-[#F7F9FC]'
              }`}
            >
              🌟 Tất cả chủ đề
            </button>

            {TOPICS.map((t) => {
              const active = selectedTopic === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopic(t.id)}
                  style={
                    active
                      ? { backgroundColor: t.color, borderColor: t.color }
                      : undefined
                  }
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl font-extrabold text-xs border-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white border-transparent text-[#555555] hover:bg-[#F7F9FC]'
                  }`}
                >
                  {t.emoji} {t.code}. {t.shortTitle}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 w-full">
          {mode === 'summary' && (
            <SummaryMode
              selectedTopic={selectedTopic}
              masteredTopics={masteredTopics}
              onToggleMastered={handleToggleMastered}
            />
          )}
          {mode === 'flashcard' && (
            <FlashcardMode selectedTopic={selectedTopic} onAddXp={handleAddXp} />
          )}
          {mode === 'quiz' && (
            <QuizMode
              selectedTopic={selectedTopic}
              onCorrectAnswer={handleCorrectAnswer}
              onWrongAnswer={handleWrongAnswer}
            />
          )}
          {mode === 'drag' && (
            <DragMatchMode
              onCorrectAnswer={handleCorrectAnswer}
              onWrongAnswer={handleWrongAnswer}
            />
          )}
          {mode === 'situation' && (
            <SituationMode
              selectedTopic={selectedTopic}
              onCorrectAnswer={handleCorrectAnswer}
              onWrongAnswer={handleWrongAnswer}
            />
          )}
          {mode === 'fill' && (
            <FillBlankMode
              selectedTopic={selectedTopic}
              onCorrectAnswer={handleCorrectAnswer}
              onWrongAnswer={handleWrongAnswer}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-[#E5E5E5] px-1.5 py-1.5 grid grid-cols-6 gap-1 shadow-lg">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              style={active ? { color: m.color } : undefined}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold transition-colors ${
                active ? 'bg-[#F3F4F6]' : 'text-[#777777]'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-full px-0.5">{m.label}</span>
            </button>
          );
        })}
      </nav>

      <footer className="hidden md:block py-3 text-center text-xs font-bold text-[#AFAFAF]">
        Trường TH&amp;THCS Đông Hải 2 • GV: Nguyễn Thị Thúy Hằng • Đề cương ôn tập GDCD Lớp 9 Cuối Kì I
      </footer>
    </div>
  );
}
