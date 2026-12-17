import { useState } from 'react';
import { CheckIcon, CopyIcon, LockIcon, TicketIcon, UnlockIcon } from './Icons.jsx';

export function RewardCard({ reward, isNewlyUnlocked = false, onCopySuccess }) {
  const [copied, setCopied] = useState(false);
  const [manualCopyHint, setManualCopyHint] = useState(false);

  const unlocked = Boolean(reward?.unlocked && reward?.code);

  const handleCopy = async () => {
    if (!unlocked) return;
    setManualCopyHint(false);

    try {
      await navigator.clipboard.writeText(reward.code);
      setCopied(true);
      onCopySuccess?.(reward.day);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: prompt manual copy if browser blocks clipboard permission
      setManualCopyHint(true);
    }
  };

  if (!unlocked) {
    return (
      <article
        className="poster-box bg-[#141414] text-[#FFFFFF] p-5 flex flex-col justify-between min-h-[210px]"
        aria-label={`Hadiah Hari ${reward.day}, terkunci`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#FFFFFF]/25 pb-3 mb-4">
            <span className="font-mono-code text-xs uppercase tracking-widest bg-[#C1121F] text-[#FFFFFF] px-2 py-0.5 font-bold">
              HARI {reward.day}
            </span>
            <LockIcon className="w-5 h-5 text-[#F5F0E6]" />
          </div>

          <h3 className="font-display text-2xl uppercase tracking-wide text-[#FFFFFF]">
            {reward.title}
          </h3>
          {reward.description && (
            <p className="mt-2 text-sm text-[#F5F0E6]/80">{reward.description}</p>
          )}
        </div>

        <div className="mt-5 pt-3 border-t border-dashed border-[#FFFFFF]/30 flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#F5F0E6]">
          <LockIcon className="w-4 h-4 shrink-0" />
          <span>Terbuka di Hari {reward.day}</span>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`poster-box-red bg-[#FFFFFF] text-[#141414] p-5 flex flex-col justify-between min-h-[210px] ${
        isNewlyUnlocked ? 'animate-stamp ring-2 ring-[#C1121F]' : ''
      }`}
      aria-label={`Hadiah Hari ${reward.day}, terbuka`}
    >
      <div>
        <div className="flex items-center justify-between border-b-2 border-[#141414] pb-3 mb-4">
          <span className="font-mono-code text-xs uppercase tracking-widest bg-[#C1121F] text-[#FFFFFF] px-2 py-0.5 font-bold inline-flex items-center gap-1.5">
            <TicketIcon className="w-3.5 h-3.5" />
            <span>HARI {reward.day} • TERBUKA</span>
          </span>
          <UnlockIcon className="w-5 h-5 text-[#C1121F]" />
        </div>

        <h3 className="font-display text-2xl uppercase tracking-wide text-[#141414]">
          {reward.title}
        </h3>
        {reward.description && (
          <p className="mt-1.5 text-sm text-[#6B665E]">{reward.description}</p>
        )}
      </div>

      <div className="mt-5 pt-3 border-t-2 border-dashed border-[#141414]">
        <div className="flex items-stretch gap-2">
          <input
            type="text"
            readOnly
            value={reward.code}
            aria-label={`Kode hadiah hari ke-${reward.day}`}
            onFocus={(e) => e.target.select()}
            className="flex-1 min-w-0 bg-[#F5F0E6] border-2 border-[#141414] px-3 py-2 font-mono-code text-sm sm:text-base font-bold text-[#141414] select-all"
          />
          <button
            type="button"
            onClick={handleCopy}
            className={`poster-btn px-3.5 py-2 text-xs uppercase tracking-wider shrink-0 ${
              copied
                ? 'bg-[#141414] text-[#FFFFFF]'
                : 'bg-[#C1121F] text-[#FFFFFF]'
            }`}
          >
            {copied ? (
              <>
                <CheckIcon className="w-4 h-4" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <CopyIcon className="w-4 h-4" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `Kode hari ${reward.day} tersalin ke clipboard.` : ''}
        </span>

        {manualCopyHint && (
          <p className="mt-2 text-xs text-[#C1121F] font-medium">
            Izin clipboard diblokir browser. Pilih teks kode di atas lalu salin manual (Ctrl+C).
          </p>
        )}
      </div>
    </article>
  );
}
