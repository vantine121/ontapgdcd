import { CheckCircle2, Circle } from 'lucide-react';
import { TOPICS } from '../data/gdcd9Data';

export default function SummaryMode({ selectedTopic, masteredTopics, onToggleMastered }) {
  const visibleTopics =
    selectedTopic === 'all' ? TOPICS : TOPICS.filter((t) => t.id === selectedTopic);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#3C3C3C]">
            Sổ tay tóm tắt đề cương
          </h2>
          <p className="text-sm font-semibold text-[#777777]">
            Đọc nhanh 3 chủ đề trọng tâm và đánh dấu "Đã thuộc" khi bạn đã nắm vững.
          </p>
        </div>
        <div className="px-4 py-2 rounded-2xl bg-[#ECFCE5] border-2 border-[#A5ED6E] text-[#46A302] font-extrabold text-sm shrink-0">
          Đã thuộc {masteredTopics.length}/{TOPICS.length} chủ đề
        </div>
      </div>

      <div className="space-y-5">
        {visibleTopics.map((topic) => {
          const isMastered = masteredTopics.includes(topic.id);
          return (
            <section
              key={topic.id}
              className="bg-white rounded-3xl border-2 border-[#E5E5E5] overflow-hidden shadow-xs"
            >
              <div
                className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#E5E5E5]"
                style={{ backgroundColor: topic.lightBg }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{topic.emoji}</span>
                  <div>
                    <span
                      className="inline-block text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white mb-1"
                      style={{ backgroundColor: topic.color }}
                    >
                      Chủ đề {topic.code}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#3C3C3C]">
                      {topic.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleMastered(topic.id)}
                  className={`duo-btn flex items-center gap-2 px-4 py-2 rounded-2xl font-extrabold text-sm border-b-4 cursor-pointer ${
                    isMastered
                      ? 'bg-[#58CC02] border-[#46A302] text-white'
                      : 'bg-white border-[#D4D4D4] text-[#555555] border-2'
                  }`}
                >
                  {isMastered ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Đã thuộc
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      Đánh dấu đã thuộc
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 grid gap-4 md:grid-cols-2">
                {topic.notes.map((note) => (
                  <div
                    key={note.heading}
                    className="rounded-2xl bg-[#F9FAFB] border-2 border-[#EEEEEE] p-4"
                  >
                    <h4 className="font-extrabold text-[#3C3C3C] mb-2 text-base">
                      {note.heading}
                    </h4>
                    <ul className="space-y-2 text-sm font-semibold text-[#555555] leading-relaxed">
                      {note.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: topic.color }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
