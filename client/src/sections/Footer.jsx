import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../lib/config.js';

export function Footer() {
  return (
    <footer className="bg-[#141414] text-[#F5F0E6] border-t-4 border-[#141414] py-10 px-5 sm:px-8 lg:px-12 pb-24 lg:pb-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-2xl uppercase text-[#FFFFFF]">
            NAIKKAN BENDERAMU — 17 AGUSTUS
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#F5F0E6]/75">
            Kampanye daily check-in 11 hari untuk game indie {APP_CONFIG.gameTitle}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-mono-code uppercase">
          <Link
            to="/privasi"
            className="underline underline-offset-4 hover:text-[#C1121F]"
          >
            Kebijakan Privasi
          </Link>
          <a
            href={APP_CONFIG.itchIoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[#C1121F]"
          >
            itch.io
          </a>
          <a
            href={`mailto:${APP_CONFIG.contactEmail}`}
            className="underline underline-offset-4 hover:text-[#C1121F]"
          >
            Kontak
          </a>
        </div>
      </div>
    </footer>
  );
}
