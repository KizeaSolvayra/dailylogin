import { CheckIcon, TicketIcon } from './Icons.jsx';

const TOTAL_DAYS = 11;
const REWARD_MILESTONES = new Set([3, 7, 11]);
const DAYS_ASC = Array.from({ length: TOTAL_DAYS }, (_, idx) => TOTAL_DAYS - idx); // 11 down to 1

export function FlagTracker({ completedDays = 0, isLoggedIn = false }) {
  const clamped = Math.max(0, Math.min(TOTAL_DAYS, completedDays));
  // Flag rises from bottom (0%) to top (100%)
  const progressPercent = (clamped / TOTAL_DAYS) * 100;

  return (
    <div
      role="progressbar"
      aria-label="Progres perjalanan check-in 11 hari"
      aria-valuemin={0}
      aria-valuemax={TOTAL_DAYS}
      aria-valuenow={clamped}
      aria-valuetext={
        isLoggedIn ? `Hari ${clamped} dari ${TOTAL_DAYS}` : 'Belum masuk. Hari 0 dari 11'
      }
      className="poster-box bg-[#FFFFFF] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between border-b-2 border-[#141414] pb-3 mb-5">
        <span className="font-mono-code text-xs uppercase tracking-widest text-[#6B665E]">
          TIANG BENDERA 11 LANGKAH
        </span>
        <span className="font-mono-code text-xs font-bold bg-[#141414] text-[#FFFFFF] px-2.5 py-1">
          {clamped}/{TOTAL_DAYS}
        </span>
      </div>

      <div className="relative flex gap-4 sm:gap-6 items-stretch">
        {/* Vertical Pole & Animated Flag */}
        <div className="relative w-20 sm:w-24 shrink-0 flex flex-col items-center py-2">
          {/* Finial top */}
          <div className="w-4 h-4 bg-[#141414] border-2 border-[#141414] z-10" />

          {/* Pole shaft */}
          <div className="relative w-2.5 flex-1 min-h-[374px] bg-[#141414]">
            {/* Red rising fill inside pole */}
            <div
              className="absolute bottom-0 left-0 right-0 bg-[#C1121F] transition-all duration-300 ease-out"
              style={{ height: `${progressPercent}%` }}
            />

            {/* Merah-Putih Flag attached to current height */}
            <div
              className="absolute left-2.5 z-20 transition-all duration-300 ease-out"
              style={{
                bottom: `calc(${progressPercent}% - 14px)`,
              }}
            >
              <div className="w-14 sm:w-16 border-2 border-[#141414] shadow-[2px_2px_0_#141414]">
                <div className="h-3.5 bg-[#C1121F]" />
                <div className="h-3.5 bg-[#FFFFFF]" />
              </div>
            </div>
          </div>

          {/* Pole base plinth */}
          <div className="w-12 h-3 bg-[#141414]" />
        </div>

        {/* 11 Day Steps (Day 11 at top -> Day 1 at bottom) */}
        <ol className="flex-1 flex flex-col justify-between gap-1.5" aria-hidden="true">
          {DAYS_ASC.map((day) => {
            const done = isLoggedIn && day <= clamped;
            const isNext = isLoggedIn && day === clamped + 1 && clamped < TOTAL_DAYS;
            const isRewardDay = REWARD_MILESTONES.has(day);

            return (
              <li
                key={day}
                className={`flex items-center justify-between px-3 py-1.5 border-2 text-xs sm:text-sm transition-colors duration-150 ${
                  done
                    ? 'bg-[#C1121F] border-[#141414] text-[#FFFFFF] font-bold'
                    : isNext
                    ? 'bg-[#F5F0E6] border-[#C1121F] text-[#141414] font-bold'
                    : 'bg-[#F5F0E6] border-[#141414]/25 text-[#6B665E]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-code w-6">
                    {String(day).padStart(2, '0')}
                  </span>
                  <span>Hari {day}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {isRewardDay && (
                    <span
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-mono-code uppercase border ${
                        done
                          ? 'bg-[#141414] text-[#FFFFFF] border-[#141414]'
                          : 'bg-[#FFFFFF] text-[#C1121F] border-[#C1121F]'
                      }`}
                    >
                      <TicketIcon className="w-3 h-3" />
                      <span>Hadiah</span>
                    </span>
                  )}

                  {done ? (
                    <CheckIcon className="w-4 h-4" />
                  ) : isNext ? (
                    <span className="font-mono-code text-[11px] uppercase text-[#C1121F]">
                      Berikutnya
                    </span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
