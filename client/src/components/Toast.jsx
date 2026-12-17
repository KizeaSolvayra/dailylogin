import { CheckIcon, AlertIcon } from './Icons.jsx';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className="fixed top-4 right-4 z-[80] max-w-sm animate-stamp"
    >
      <div
        className={`poster-box flex items-start gap-3 px-4 py-3 ${
          isError
            ? 'bg-[#141414] text-[#FFFFFF]'
            : 'bg-[#FFFFFF] text-[#141414]'
        }`}
      >
        <span
          className={`mt-0.5 shrink-0 ${
            isError ? 'text-[#C1121F]' : 'text-[#C1121F]'
          }`}
        >
          {isError ? (
            <AlertIcon className="w-5 h-5" />
          ) : (
            <CheckIcon className="w-5 h-5" />
          )}
        </span>
        <p className="text-sm font-semibold leading-snug flex-1">
          {toast.message}
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup pemberitahuan"
          className="text-xs font-mono-code uppercase px-1.5 py-0.5 border border-current cursor-pointer hover:opacity-75"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
