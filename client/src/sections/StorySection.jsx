import { APP_CONFIG } from '../lib/config.js';
import { DownloadIcon } from '../components/Icons.jsx';

const GALLERY_CARDS = [
  {
    code: 'ADEGAN 01',
    title: 'KAMPUNG HALAMAN',
    caption: 'Menelusuri jejak cerita lama menjelang malam 17 Agustus.',
    accent: 'bg-[#141414] text-[#F5F0E6]',
  },
  {
    code: 'ADEGAN 02',
    title: 'BENDERA YANG HILANG',
    caption: 'Menemukan potongan kisah perjuangan yang terlupakan.',
    accent: 'bg-[#C1121F] text-[#FFFFFF]',
  },
  {
    code: 'ADEGAN 03',
    title: 'PUNCAK PENGIBARAN',
    caption: 'Merayakan makna kemerdekaan bersama warga di akhir perjalanan.',
    accent: 'bg-[#FFFFFF] text-[#141414]',
  },
];

export function StorySection() {
  return (
    <section
      id="cerita"
      className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto border-b-4 border-[#141414]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <span className="font-mono-code text-xs uppercase tracking-widest bg-[#141414] text-[#FFFFFF] px-2.5 py-1 inline-block">
            03 — CERITA GAME
          </span>

          <h2 className="font-display text-[36px] sm:text-[52px] uppercase text-[#141414]">
            TENTANG {APP_CONFIG.gameTitle}
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#141414] leading-relaxed">
            <p>
              Menjelang peringatan kemerdekaan, bendera pusaka milik kampung tiba-tiba hilang dari balai warga. Seorang remaja memutuskan menelusuri jejak cerita lama untuk mengembalikannya sebelum upacara dimulai.
            </p>
            <p>
              Sepanjang perjalanan, ia bukan hanya mencari kain merah-putih yang hilang, tetapi juga menemukan makna kemerdekaan lewat ingatan para tetua, benda peninggalan, dan pilihan-pilihan kecil yang ia ambil.
            </p>
            <p className="text-sm font-mono-code text-[#6B665E]">
              Game indie offline • Unreal Engine • Tersedia gratis di itch.io
            </p>
          </div>

          <div className="pt-2">
            <a
              href={APP_CONFIG.itchIoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="poster-btn bg-[#C1121F] text-[#FFFFFF] px-6 py-3 text-sm sm:text-base uppercase tracking-wide"
            >
              <DownloadIcon className="w-5 h-5" />
              <span>Unduh Game di itch.io</span>
            </a>
          </div>
        </div>

        {/* Printed-style Screenshot Gallery Slots (F-07) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GALLERY_CARDS.map((card, index) => (
            <figure
              key={card.code}
              className={`poster-box bg-[#FFFFFF] p-3 ${
                index === 2 ? 'sm:col-span-2' : ''
              }`}
            >
              <div
                className={`border-2 border-[#141414] p-5 min-h-[130px] flex flex-col justify-between ${card.accent}`}
              >
                <span className="font-mono-code text-xs uppercase tracking-widest opacity-85">
                  {card.code}
                </span>
                <p className="font-display text-2xl uppercase mt-4">{card.title}</p>
              </div>
              <figcaption className="mt-2.5 text-xs sm:text-sm text-[#141414] font-medium">
                {card.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
