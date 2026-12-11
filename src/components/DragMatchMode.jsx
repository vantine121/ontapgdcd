import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { GripVertical, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';

const MATCH_ROUNDS = [
  {
    id: 'round-1',
    title: 'Vòng 1: Ghép Khái niệm & Phẩm chất cốt lõi',
    pairs: [
      {
        id: 'p1',
        term: 'Hoạt động cộng đồng',
        def: 'Hoạt động do cá nhân, tập thể tổ chức nhằm mang lại lợi ích chung cho cộng đồng.',
      },
      {
        id: 'p2',
        term: 'Khách quan',
        def: 'Nhìn nhận sự vật, hiện tượng chính xác, trung thực, không định kiến, thiên vị.',
      },
      {
        id: 'p3',
        term: 'Công bằng',
        def: 'Đối xử bình đẳng, không thiên vị trên cơ sở phù hợp lẽ phải, đạo đức, pháp luật.',
      },
      {
        id: 'p4',
        term: 'Bảo vệ hòa bình',
        def: 'Giải quyết mâu thuẫn bằng thương lượng, hòa giải; tạo môi trường ổn định hợp tác.',
      },
    ],
  },
  {
    id: 'round-2',
    title: 'Vòng 2: Ghép Biểu hiện & Tục ngữ thực tế',
    pairs: [
      {
        id: 'p5',
        term: '"Nói có sách, mách có chứng"',
        def: 'Câu tục ngữ thể hiện thái độ khách quan trong cuộc sống.',
      },
      {
        id: 'p6',
        term: 'Định kiến, hẹp hòi, thiên vị',
        def: 'Những biểu hiện cần TRÁNH để giữ sự khách quan, công bằng.',
      },
      {
        id: 'p7',
        term: 'Thờ ơ, vô cảm trước hoạn nạn',
        def: 'Hành vi TRÁI với tinh thần tích cực tham gia hoạt động cộng đồng.',
      },
      {
        id: 'p8',
        term: 'Giao lưu văn hóa quốc tế',
        def: 'Hoạt động của học sinh giúp tăng cường tình đoàn kết các dân tộc.',
      },
    ],
  },
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function DragMatchMode({ onCorrectAnswer, onWrongAnswer }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [shuffledTerms, setShuffledTerms] = useState([]);
  const [placed, setPlaced] = useState({}); // defId -> termPairId
  const [selectedTermId, setSelectedTermId] = useState(null);
  const [draggedTermId, setDraggedTermId] = useState(null);
  const [finished, setFinished] = useState(false);

  const round = MATCH_ROUNDS[roundIdx];

  useEffect(() => {
    setShuffledTerms(shuffleArray(round.pairs));
    setPlaced({});
    setSelectedTermId(null);
    setDraggedTermId(null);
  }, [roundIdx, round]);

  const placedTermIds = Object.values(placed);
  const availableTerms = shuffledTerms.filter((t) => !placedTermIds.includes(t.id));

  const assignTermToSlot = (slotId, termId) => {
    if (!termId || placed[slotId]) return;
    const isCorrect = slotId === termId;
    if (isCorrect) {
      const nextPlaced = { ...placed, [slotId]: termId };
      setPlaced(nextPlaced);
      setSelectedTermId(null);
      setDraggedTermId(null);
      onCorrectAnswer(15);

      if (Object.keys(nextPlaced).length === round.pairs.length) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      }
    } else {
      onWrongAnswer();
      setSelectedTermId(null);
      setDraggedTermId(null);
    }
  };

  const isRoundComplete = Object.keys(placed).length === round.pairs.length;

  const handleNextRound = () => {
    if (roundIdx + 1 < MATCH_ROUNDS.length) {
      setRoundIdx((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestartAll = () => {
    setRoundIdx(0);
    setFinished(false);
    setShuffledTerms(shuffleArray(MATCH_ROUNDS[0].pairs));
    setPlaced({});
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-[#E5E5E5] p-6 text-center space-y-4">
        <div className="text-5xl">🎯</div>
        <h2 className="text-xl font-black text-[#3C3C3C]">
          Hoàn thành thử thách Kéo thả!
        </h2>
        <p className="text-sm font-bold text-[#777777]">
          Bạn đã ghép chính xác toàn bộ {MATCH_ROUNDS.length} vòng ôn tập trọng tâm.
        </p>
        <button
          type="button"
          onClick={handleRestartAll}
          className="duo-btn px-6 py-2.5 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Chơi lại từ đầu
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Header bar */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-[#3C3C3C]">
            {round.title}
          </h2>
          <p className="text-xs font-semibold text-[#777777]">
            Kéo thẻ từ khóa (hoặc chạm chọn trên điện thoại) thả vào đúng ô mô tả
          </p>
        </div>
        <span className="text-xs font-black px-3 py-1 rounded-full bg-[#ECFCE5] text-[#46A302]">
          {Object.keys(placed).length}/{round.pairs.length} cặp
        </span>
      </div>

      {/* Draggable Terms Pool */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-3">
        {availableTerms.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {availableTerms.map((item) => {
              const isSelected = selectedTermId === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggedTermId(item.id)}
                  onClick={() =>
                    setSelectedTermId((prev) => (prev === item.id ? null : item.id))
                  }
                  className={`duo-btn select-none px-3 py-2 rounded-xl border-2 border-b-4 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                      : 'bg-[#F7F9FC] border-[#D4D4D4] text-[#3C3C3C] hover:bg-[#EDF2F7]'
                  }`}
                >
                  <GripVertical className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  <span>{item.term}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 py-1">
            <span className="text-sm font-extrabold text-[#46A302] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Xuất sắc! Bạn đã ghép đúng hết vòng này.
            </span>
            <button
              type="button"
              onClick={handleNextRound}
              className="duo-btn px-5 py-2 rounded-xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              {roundIdx + 1 < MATCH_ROUNDS.length ? 'Vòng tiếp theo' : 'Hoàn thành'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Drop Zones Grid */}
      <div className="grid sm:grid-cols-2 gap-2.5">
        {round.pairs.map((pair) => {
          const matchedId = placed[pair.id];
          const matchedPair = round.pairs.find((p) => p.id === matchedId);

          return (
            <div
              key={pair.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => assignTermToSlot(pair.id, draggedTermId)}
              onClick={() => {
                if (selectedTermId) assignTermToSlot(pair.id, selectedTermId);
              }}
              className={`rounded-2xl border-2 p-3 transition-colors flex flex-col justify-between gap-2 ${
                matchedPair
                  ? 'bg-[#ECFCE5] border-[#89E219]'
                  : selectedTermId || draggedTermId
                  ? 'bg-[#E5F7FF]/60 border-dashed border-[#1CB0F6] cursor-pointer'
                  : 'bg-white border-[#E5E5E5]'
              }`}
            >
              <p className="text-xs sm:text-sm font-bold text-[#4B5563] leading-snug">
                {pair.def}
              </p>

              <div
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold text-center border-2 ${
                  matchedPair
                    ? 'bg-[#58CC02] border-[#46A302] text-white'
                    : 'bg-[#F7F9FC] border-dashed border-[#CCCCCC] text-[#AFAFAF]'
                }`}
              >
                {matchedPair ? `✅ ${matchedPair.term}` : 'Thả hoặc chạm thẻ vào đây'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
