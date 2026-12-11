import { useState } from 'react';
import { CheckSquare, Square, CheckCircle2, XCircle, ThumbsUp, ShieldAlert } from 'lucide-react';
import { SITUATIONS, BEHAVIOR_SORT_ITEMS, TOPICS } from '../data/gdcd9Data';

export default function SituationMode({ selectedTopic, onCorrectAnswer, onWrongAnswer }) {
  const [subTab, setSubTab] = useState('situations'); // 'situations' | 'sort'

  // Situations state
  const situations =
    selectedTopic === 'all'
      ? SITUATIONS
      : SITUATIONS.filter((s) => s.topicId === selectedTopic);

  const [sitAnswers, setSitAnswers] = useState({});
  const [sitChecked, setSitChecked] = useState({});

  // Behavior Sort state
  const [sortPlacements, setSortPlacements] = useState({}); // id -> 'good' | 'bad'
  const [activeItem, setActiveItem] = useState(null);

  const toggleOption = (sitId, optId) => {
    if (sitChecked[sitId]) return;
    setSitAnswers((prev) => {
      const current = prev[sitId] || [];
      return {
        ...prev,
        [sitId]: current.includes(optId)
          ? current.filter((x) => x !== optId)
          : [...current, optId],
      };
    });
  };

  const checkSituation = (sit) => {
    const picked = sitAnswers[sit.id] || [];
    const correctIds = sit.options.filter((o) => o.isCorrect).map((o) => o.id);
    const isExact =
      picked.length === correctIds.length &&
      correctIds.every((id) => picked.includes(id));

    setSitChecked((prev) => ({ ...prev, [sit.id]: { checked: true, isExact } }));
    if (isExact) {
      onCorrectAnswer(20);
    } else {
      onWrongAnswer();
    }
  };

  const resetSituation = (sitId) => {
    setSitAnswers((prev) => ({ ...prev, [sitId]: [] }));
    setSitChecked((prev) => {
      const copy = { ...prev };
      delete copy[sitId];
      return copy;
    });
  };

  const [draggedItem, setDraggedItem] = useState(null);

  const handlePlaceItem = (group, itemOverride = null) => {
    const targetItem = itemOverride || activeItem;
    if (!targetItem) return;
    const isCorrect = targetItem.group === group;
    setSortPlacements((prev) => ({ ...prev, [targetItem.id]: group }));
    if (isCorrect) {
      onCorrectAnswer(10);
    } else {
      onWrongAnswer();
    }
    setActiveItem(null);
    setDraggedItem(null);
  };

  const unplacedItems = BEHAVIOR_SORT_ITEMS.filter((i) => !sortPlacements[i.id]);
  const goodItems = BEHAVIOR_SORT_ITEMS.filter((i) => sortPlacements[i.id] === 'good');
  const badItems = BEHAVIOR_SORT_ITEMS.filter((i) => sortPlacements[i.id] === 'bad');

  return (
    <div className="space-y-6">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setSubTab('situations')}
          className={`duo-btn px-5 py-2.5 rounded-2xl font-extrabold text-sm border-2 border-b-4 cursor-pointer ${
            subTab === 'situations'
              ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
              : 'bg-white border-[#E5E5E5] text-[#555555]'
          }`}
        >
          🎭 Xử lý tình huống thực tế ({situations.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('sort')}
          className={`duo-btn px-5 py-2.5 rounded-2xl font-extrabold text-sm border-2 border-b-4 cursor-pointer ${
            subTab === 'sort'
              ? 'bg-[#CE82FF] border-[#A855F7] text-white'
              : 'bg-white border-[#E5E5E5] text-[#555555]'
          }`}
        >
          🗂️ Phân loại hành vi Nên làm / Cần tránh
        </button>
      </div>

      {subTab === 'situations' ? (
        situations.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-8 text-center font-bold text-[#777777]">
            Chủ đề này chưa có bài tập tình huống riêng. Hãy chọn "Tất cả chủ đề" hoặc Chủ đề II, III nhé!
          </div>
        ) : (
          <div className="space-y-5">
            {situations.map((sit) => {
              const topic = TOPICS.find((t) => t.id === sit.topicId);
              const picked = sitAnswers[sit.id] || [];
              const result = sitChecked[sit.id];

              return (
                <div
                  key={sit.id}
                  className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: topic?.color || '#1CB0F6' }}
                    >
                      {sit.badge} • {topic?.shortTitle}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#3C3C3C]">{sit.title}</h3>
                  <p className="text-sm sm:text-base font-semibold text-[#4B5563] bg-[#F7F9FC] p-4 rounded-2xl border-2 border-[#EEEEEE] leading-relaxed">
                    {sit.scenario}
                  </p>

                  <p className="text-sm font-extrabold text-[#1CB0F6]">{sit.prompt}</p>

                  <div className="space-y-2.5">
                    {sit.options.map((opt) => {
                      const isPicked = picked.includes(opt.id);
                      let cls = 'bg-white border-[#E5E5E5] text-[#3C3C3C]';
                      if (!result && isPicked) {
                        cls = 'bg-[#E5F7FF] border-[#1CB0F6] text-[#1899D6]';
                      } else if (result && opt.isCorrect) {
                        cls = 'bg-[#ECFCE5] border-[#58CC02] text-[#46A302]';
                      } else if (result && isPicked && !opt.isCorrect) {
                        cls = 'bg-[#FFECEC] border-[#FF4B4B] text-[#D92D20]';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => toggleOption(sit.id, opt.id)}
                          className={`w-full text-left p-3.5 rounded-2xl border-2 font-bold text-sm flex items-start gap-3 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {isPicked ? (
                            <CheckSquare className="w-5 h-5 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-5 h-5 shrink-0 mt-0.5" />
                          )}
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {!result ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={picked.length === 0}
                        onClick={() => checkSituation(sit)}
                        className="duo-btn px-6 py-2.5 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-extrabold text-sm disabled:bg-[#E5E5E5] disabled:border-[#CCCCCC] disabled:text-[#AFAFAF] cursor-pointer disabled:cursor-not-allowed"
                      >
                        Kiểm tra tình huống
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        result.isExact
                          ? 'bg-[#ECFCE5] border-[#89E219]'
                          : 'bg-[#FFF4E0] border-[#FFD89B]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {result.isExact ? (
                          <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-[#FF9600] shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-black text-sm text-[#3C3C3C]">
                            {result.isExact
                              ? 'Tuyệt vời! Bạn phân tích hoàn toàn chính xác (+20 XP)'
                              : 'Xem lại các đáp án được tô xanh ở trên nhé!'}
                          </p>
                          <p className="text-sm font-semibold text-[#555555] mt-0.5">
                            {sit.explanation}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => resetSituation(sit.id)}
                        className="duo-btn px-4 py-2 rounded-xl bg-white border-2 border-b-4 border-[#D4D4D4] text-xs font-extrabold text-[#555555] shrink-0 cursor-pointer"
                      >
                        Làm lại
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Behavior Sort Game */
        <div className="space-y-5">
          <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#3C3C3C]">
                  Chạm chọn 1 hành vi bên dưới rồi xếp vào nhóm đúng
                </h3>
                <p className="text-sm font-semibold text-[#777777]">
                  Còn lại {unplacedItems.length}/{BEHAVIOR_SORT_ITEMS.length} hành vi
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSortPlacements({});
                  setActiveItem(null);
                }}
                className="duo-btn px-4 py-2 rounded-xl bg-white border-2 border-b-4 border-[#D4D4D4] text-xs font-extrabold text-[#555555] cursor-pointer"
              >
                Chơi lại
              </button>
            </div>

            {unplacedItems.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {unplacedItems.map((item) => {
                  const selected = activeItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable
                      onDragStart={() => setDraggedItem(item)}
                      onClick={() => setActiveItem(item)}
                      className={`duo-btn px-3.5 py-2 rounded-2xl border-2 border-b-4 font-bold text-xs sm:text-sm cursor-grab active:cursor-grabbing ${
                        selected
                          ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                          : 'bg-[#F7F9FC] border-[#D4D4D4] text-[#3C3C3C]'
                      }`}
                    >
                      {item.text}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#ECFCE5] border-2 border-[#89E219] text-[#46A302] font-extrabold text-center">
                🎉 Bạn đã phân loại xong toàn bộ hành vi!
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Good bucket */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handlePlaceItem('good', draggedItem)}
              onClick={() => handlePlaceItem('good')}
              className={`rounded-3xl border-2 border-dashed p-4 min-h-[180px] transition-colors ${
                activeItem || draggedItem
                  ? 'bg-[#ECFCE5] border-[#58CC02] cursor-pointer hover:bg-[#E0FAD3]'
                  : 'bg-white border-[#A5ED6E]'
              }`}
            >
              <div className="flex items-center gap-2 mb-3 text-[#46A302] font-black">
                <ThumbsUp className="w-5 h-5" />
                <span>NÊN LÀM (Tích cực / Công bằng / Hòa bình)</span>
              </div>
              <div className="space-y-2">
                {goodItems.map((item) => {
                  const ok = item.group === 'good';
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border-2 font-bold text-sm flex items-center justify-between ${
                        ok
                          ? 'bg-[#ECFCE5] border-[#89E219] text-[#2B6500]'
                          : 'bg-[#FFECEC] border-[#FF8F8F] text-[#D92D20]'
                      }`}
                    >
                      <span>{item.text}</span>
                      <span>{ok ? '✅' : '❌ Sai nhóm'}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bad bucket */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handlePlaceItem('bad', draggedItem)}
              onClick={() => handlePlaceItem('bad')}
              className={`rounded-3xl border-2 border-dashed p-4 min-h-[180px] transition-colors ${
                activeItem || draggedItem
                  ? 'bg-[#FFECEC] border-[#FF4B4B] cursor-pointer hover:bg-[#FFE0E0]'
                  : 'bg-white border-[#FFA8A8]'
              }`}
            >
              <div className="flex items-center gap-2 mb-3 text-[#D92D20] font-black">
                <ShieldAlert className="w-5 h-5" />
                <span>CẦN TRÁNH (Thờ ơ / Thiên vị / Hiếu chiến)</span>
              </div>
              <div className="space-y-2">
                {badItems.map((item) => {
                  const ok = item.group === 'bad';
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border-2 font-bold text-sm flex items-center justify-between ${
                        ok
                          ? 'bg-[#ECFCE5] border-[#89E219] text-[#2B6500]'
                          : 'bg-[#FFECEC] border-[#FF8F8F] text-[#D92D20]'
                      }`}
                    >
                      <span>{item.text}</span>
                      <span>{ok ? '✅' : '❌ Sai nhóm'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
