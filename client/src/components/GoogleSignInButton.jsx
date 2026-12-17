import { useEffect, useRef, useState } from 'react';
import { APP_CONFIG, hasConfiguredGoogleClient } from '../lib/config.js';
import { useAuth } from '../hooks/useAuth.jsx';
import { UserIcon } from './Icons.jsx';

export function GoogleSignInButton({ onSuccess, onError, label = 'Masuk dengan Google' }) {
  const { loginWithGoogle } = useAuth();
  const btnContainerRef = useRef(null);
  const [gsiReady, setGsiReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');

  const isConfigured = hasConfiguredGoogleClient();

  useEffect(() => {
    if (!isConfigured) return;

    let cancelled = false;

    const tryInit = () => {
      const gis = window.google?.accounts?.id;
      if (!gis || !btnContainerRef.current) return false;

      gis.initialize({
        client_id: APP_CONFIG.googleClientId,
        callback: async (response) => {
          if (!response?.credential) return;
          setBusy(true);
          setLocalError('');
          try {
            const user = await loginWithGoogle(response.credential);
            onSuccess?.(user);
          } catch (err) {
            const msg = err?.message || 'Gagal masuk dengan Google. Coba lagi.';
            setLocalError(msg);
            onError?.(msg);
          } finally {
            setBusy(false);
          }
        },
      });

      btnContainerRef.current.innerHTML = '';
      gis.renderButton(btnContainerRef.current, {
        theme: 'outline',
        size: 'large',
        type: 'standard',
        shape: 'rectangular',
        text: 'signin_with',
        locale: 'id',
        width: 260,
      });

      if (!cancelled) setGsiReady(true);
      return true;
    };

    if (!tryInit()) {
      const interval = setInterval(() => {
        if (tryInit()) {
          clearInterval(interval);
        }
      }, 250);

      const timeout = setTimeout(() => clearInterval(interval), 8000);
      return () => {
        cancelled = true;
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [isConfigured, loginWithGoogle, onSuccess, onError]);

  const handleFallbackClick = () => {
    const msg =
      'VITE_GOOGLE_CLIENT_ID belum diatur. Isi Client ID Google OAuth di file .env untuk mengaktifkan login Google.';
    setLocalError(msg);
    onError?.(msg);
  };

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {isConfigured ? (
        <div className="relative">
          <div
            ref={btnContainerRef}
            className="poster-box bg-[#FFFFFF] p-0.5 min-h-[44px] min-w-[260px] flex items-center justify-center"
          />
          {!gsiReady && (
            <div className="poster-box bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#141414]">
              Memuat tombol Google...
            </div>
          )}
          {busy && (
            <p className="mt-1.5 text-xs font-mono-code text-[#141414]">
              Memverifikasi akun Google...
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleFallbackClick}
          className="poster-btn bg-[#C1121F] text-[#FFFFFF] px-5 py-2.5 text-sm uppercase tracking-wide"
        >
          <UserIcon className="w-4 h-4" />
          <span>{label}</span>
        </button>
      )}

      {localError && (
        <p role="alert" className="text-xs font-medium text-[#C1121F] max-w-xs">
          {localError}
        </p>
      )}
    </div>
  );
}
