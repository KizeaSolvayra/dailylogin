import { APP_CONFIG } from '../lib/config.js';
import { DownloadIcon } from '../components/Icons.jsx';

const REDEEM_STEPS = [
  {
    num: '01',
    title: 'UNDUH & JALANKAN GAME',
    desc: 'Unduh game lewat tombol itch.io, ekstrak file bila diperlukan, lalu jalankan di PC atau laptopmu (game berjalan offline).',
  },
  {
    num: '02',
    title: 'BUKA MENU KODE HADIAH',
    desc: 'Di layar menu utama game, pilih menu "Kode Hadiah" atau "Redeem Code" untuk membuka kotak input.',
  },
  {
    num: '03',
    title: 'SALIN & TEMPEL KODE',
    desc: 'Tekan tombol Salin pada kartu hadiah Hari 3, 7, atau 11 di website ini, lalu tempel (Ctrl+V) atau ketik persis ke dalam kotak di game.',
  },
  {
    num: '04',
    title: 'KLAIM ITEM DALAM GAME',
    desc: 'Konfirmasi kode di game. Hadiah langsung aktif di penyimpanan lokal game milikmu.',
  },
];

export function RedeemSection() {
  return (
    <section
      id="redeem"
      className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest bg-[#141414] text-[#FFFFFF] px-2.5 py-1 inline-block mb-3">
            04 — CARA REDEEM
          </span>
          <h2 className="font-display text-[36px] sm:text-[52px] uppercase text-[#141414]">
            TUKAR KODE DI DALAM GAME
          </h2>
        </div>

        <a
          href={APP_CONFIG.itchIoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="poster-btn bg-[#FFFFFF] text-[#141414] px-5 py-2.5 text-sm uppercase"
        >
          <DownloadIcon className="w-4 h-4" />
          <span>Halaman itch.io</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {REDEEM_STEPS.map((step) => (
          <article
            key={step.num}
            className="poster-box bg-[#FFFFFF] p-5 flex flex-col justify-between"
          >
            <div>
              <span className="font-display text-5xl text-[#C1121F] block mb-3">
                {step.num}
              </span>
              <h3 className="font-display text-xl uppercase text-[#141414] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#141414] leading-relaxed">
                {step.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
