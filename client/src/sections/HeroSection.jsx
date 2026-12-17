import { useEffect, useRef, useState } from 'react';
import { APP_CONFIG } from '../lib/config.js';
import { useAuth } from '../hooks/useAuth.jsx';
import { GoogleSignInButton } from '../components/GoogleSignInButton.jsx';
import { DownloadIcon, FlagIcon, VolumeOffIcon, VolumeOnIcon } from '../components/Icons.jsx';

export function HeroSection({ onNotify }) {
  const { isAuthenticated } = useAuth();
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [prefersPosterOnly, setPrefersPosterOnly] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    setPrefersPosterOnly(reduced || saveData);
  }, []);

  const showVideo = !videoFailed && !prefersPosterOnly;

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (videoRef.current) {
      videoRef.current.muted = !next;
    }
  };

  const scrollToCheckIn = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('checkin')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[82vh] flex items-center bg-[#141414] text-[#FFFFFF] border-b-4 border-[#141414] overflow-hidden"
    >
      {/* Background Video or Fallback Poster Image (F-01, F-05) */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={!soundOn}
            playsInline
            preload="metadata"
            poster="/hero-poster.svg"
            className="w-full h-full object-cover"
          >
            <source
              src="/hero-bg.mp4"
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
          </video>
        ) : (
          <img
            src="/hero-poster.svg"
            alt=""
            className="w-full h-full object-cover"
          />
        )}

        {/* Solid dark overlay for text legibility (PRD 3: 50-60% solid) */}
        <div className="absolute inset-0 bg-[#141414]/60" />
      </div>

      {/* Sound toggle (F-08, default off) */}
      {showVideo && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? 'Matikan suara video' : 'Nyalakan suara video'}
          className="poster-btn absolute top-5 right-5 z-20 bg-[#141414] text-[#FFFFFF] border-[#F5F0E6] px-3 py-2 text-xs font-mono-code uppercase"
        >
          {soundOn ? (
            <>
              <VolumeOnIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Suara Nyala</span>
            </>
          ) : (
            <>
              <VolumeOffIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Suara Mati</span>
            </>
          )}
        </button>
      )}

      {/* Left-aligned Poster Headline & CTA */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#C1121F] text-[#FFFFFF] border-2 border-[#FFFFFF] px-3 py-1 mb-6 font-mono-code text-xs uppercase tracking-widest font-bold">
            <span>EDISI KEMERDEKAAN 17 AGUSTUS</span>
          </div>

          <h1 className="font-display text-[46px] sm:text-[68px] lg:text-[96px] uppercase tracking-tight text-[#FFFFFF]">
            NAIKKAN BENDERAMU.{' '}
            <span className="text-[#F5F0E6] bg-[#C1121F] px-2 inline-block mt-1">
              11 HARI.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#F5F0E6] max-w-xl leading-relaxed font-medium">
            Masuk tiap hari selama 11 hari tanpa takut progres terhapus. Buka{' '}
            <strong className="text-[#FFFFFF]">3 kode hadiah eksklusif</strong> di
            hari ke-3, ke-7, dan ke-11 untuk dipakai di game{' '}
            <span className="underline decoration-[#C1121F] decoration-2 underline-offset-4">
              {APP_CONFIG.gameTitle}
            </span>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={scrollToCheckIn}
                className="poster-btn bg-[#C1121F] text-[#FFFFFF] border-[#FFFFFF] px-6 py-3 text-base uppercase tracking-wide"
              >
                <FlagIcon className="w-5 h-5" />
                <span>Buka Check-In Hari Ini</span>
              </button>
            ) : (
              <GoogleSignInButton
                onSuccess={() => {
                  onNotify?.('Berhasil masuk! Ayo check-in hari pertamamu.');
                  scrollToCheckIn();
                }}
                onError={(msg) => onNotify?.(msg, 'error')}
              />
            )}

            <a
              href={APP_CONFIG.itchIoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="poster-btn bg-[#F5F0E6] text-[#141414] px-5 py-3 text-sm sm:text-base uppercase tracking-wide"
            >
              <DownloadIcon className="w-5 h-5" />
              <span>Unduh Game di itch.io</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
