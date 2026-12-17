import { useState } from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../lib/config.js';
import { useAuth } from '../hooks/useAuth.jsx';
import {
  useCheckInMutation,
  useEventStatus,
  useProgress,
} from '../hooks/useProgress.js';
import { FlagTracker } from '../components/FlagTracker.jsx';
import { RewardCard } from '../components/RewardCard.jsx';
import { GoogleSignInButton } from '../components/GoogleSignInButton.jsx';
import { AlertIcon, CheckIcon, DownloadIcon, FlagIcon } from '../components/Icons.jsx';

const DEFAULT_LOCKED_REWARDS = [
  {
    day: 3,
    title: 'Bekal Pejuang — Hari 3',
    description: 'Paket item awal di dalam game untuk memulai perjalanan.',
    unlocked: false,
  },
  {
    day: 7,
    title: 'Lencana Merah Putih — Hari 7',
    description: 'Aksesori spesial bertema 17 Agustus untuk karakter.',
    unlocked: false,
  },
  {
    day: 11,
    title: 'Panji Kemerdekaan — Hari 11',
    description: 'Hadiah puncak penyelesaian 11 hari perjalanan check-in.',
    unlocked: false,
  },
];

export function CheckInSection({ onNotify }) {
  const { isAuthenticated, isLoading: authLoading, sessionExpired } = useAuth();
  const statusQuery = useEventStatus();
  const progressQuery = useProgress();
  const [newlyUnlockedDay, setNewlyUnlockedDay] = useState(null);

  const checkInMutation = useCheckInMutation({
    onSuccessCallback: (data) => {
      const day = data?.progress?.completedDays;
      if (data?.newReward?.day) {
        setNewlyUnlockedDay(data.newReward.day);
        onNotify?.(
          `Check-in Hari ${day} berhasil! Kode hadiah Hari ${data.newReward.day} terbuka.`
        );
      } else {
        onNotify?.(`Check-in Hari ${day} berhasil! Bendera naik satu langkah.`);
      }
    },
    onErrorCallback: (err) => {
      onNotify?.(err?.message || 'Check-in gagal. Coba lagi.', 'error');
    },
  });

  const progress = progressQuery.data;
  const completedDays = progress?.completedDays ?? 0;
  const totalDays = progress?.totalDays ?? 11;
  const checkedInToday = Boolean(progress?.checkedInToday);
  const completed = Boolean(progress?.completed);
  const eventOpen =
    progress?.eventOpen ?? statusQuery.data?.eventOpen ?? true;
  const rewards = progress?.rewards?.length
    ? progress.rewards
    : DEFAULT_LOCKED_REWARDS;

  const isLoading = authLoading || (isAuthenticated && progressQuery.isLoading);

  return (
    <section
      id="checkin"
      className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto border-b-4 border-[#141414]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest bg-[#141414] text-[#FFFFFF] px-2.5 py-1 inline-block mb-3">
            02 — DAILY CHECK-IN
          </span>
          <h2 className="font-display text-[36px] sm:text-[52px] uppercase text-[#141414]">
            PERJALANAN 11 HARI
          </h2>
        </div>

        <div
          aria-live="polite"
          className="poster-box bg-[#FFFFFF] px-4 py-2 flex items-center gap-3"
        >
          <span className="font-mono-code text-xs uppercase text-[#6B665E]">
            Progres
          </span>
          <span className="font-display text-2xl text-[#C1121F]">
            Hari {isAuthenticated ? completedDays : 0} dari {totalDays}
          </span>
        </div>
      </div>

      {/* Main Split: Flag Tracker (left) + Action Box (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <FlagTracker
            completedDays={isAuthenticated ? completedDays : 0}
            isLoggedIn={isAuthenticated}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Status / Action Card */}
          <div className="poster-box bg-[#FFFFFF] p-6 sm:p-7">
            {isLoading ? (
              /* Flat Skeleton Loading (no shimmer gradient) */
              <div className="space-y-4" aria-busy="true" aria-label="Memuat progres">
                <div className="h-6 w-44 bg-[#141414]/15" />
                <div className="h-14 w-full bg-[#141414]/15" />
                <div className="h-4 w-64 bg-[#141414]/10" />
              </div>
            ) : sessionExpired ? (
              /* Session Expired (F-12) */
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#141414] text-[#FFFFFF] px-3 py-1 text-xs font-mono-code uppercase">
                  <AlertIcon className="w-4 h-4 text-[#C1121F]" />
                  <span>Sesi Login Berakhir</span>
                </div>
                <h3 className="font-display text-3xl uppercase">
                  MASUK ULANG UNTUK LANJUT
                </h3>
                <p className="text-sm sm:text-base text-[#141414]">
                  Sesi Anda telah kedaluwarsa. Progres check-in tetap tersimpan aman. Masuk kembali dengan Google untuk melanjutkan.
                </p>
                <GoogleSignInButton
                  onSuccess={() => onNotify?.('Berhasil masuk kembali!')}
                  onError={(msg) => onNotify?.(msg, 'error')}
                />
              </div>
            ) : !isAuthenticated ? (
              /* Visitor / Logged out */
              <div className="space-y-4">
                <span className="inline-block bg-[#F5F0E6] border-2 border-[#141414] px-3 py-1 font-mono-code text-xs uppercase font-bold">
                  Status: Pengunjung
                </span>
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#141414]">
                  MULAI KIBARKAN BENDERA
                </h3>
                <p className="text-sm sm:text-base text-[#141414]">
                  Masuk dengan akun Google untuk mulai check-in. Jika terlewat beberapa hari,{' '}
                  <strong>progres tidak akan reset</strong> dan tetap berlanjut dari hari terakhirmu.
                </p>
                <div className="pt-1">
                  <GoogleSignInButton
                    onSuccess={() =>
                      onNotify?.('Selamat datang! Tekan Check In Hari Ini untuk memulai.')
                    }
                    onError={(msg) => onNotify?.(msg, 'error')}
                  />
                </div>
                <p className="text-xs text-[#6B665E]">
                  Dengan masuk, Anda menyetujui{' '}
                  <Link
                    to="/privasi"
                    className="underline font-semibold text-[#141414] hover:text-[#C1121F]"
                  >
                    Kebijakan Privasi
                  </Link>{' '}
                  kami (hanya menyimpan data dasar akun Google).
                </p>
              </div>
            ) : progressQuery.isError ? (
              /* Network / Fetch Error (F-41) */
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#141414] text-[#FFFFFF] px-3 py-1 text-xs font-mono-code uppercase">
                  <AlertIcon className="w-4 h-4 text-[#C1121F]" />
                  <span>Gagal Memuat Data</span>
                </div>
                <p className="text-sm sm:text-base text-[#141414]">
                  {progressQuery.error?.message ||
                    'Belum berhasil mengambil data progres.'}
                </p>
                <button
                  type="button"
                  onClick={() => progressQuery.refetch()}
                  className="poster-btn bg-[#C1121F] text-[#FFFFFF] px-5 py-2.5 text-sm uppercase"
                >
                  Coba Lagi
                </button>
              </div>
            ) : completed ? (
              /* Completed Day 11 (F-24) */
              <div className="space-y-4 animate-stamp">
                <span className="inline-flex items-center gap-2 bg-[#C1121F] text-[#FFFFFF] px-3 py-1 font-mono-code text-xs uppercase font-bold">
                  <CheckIcon className="w-4 h-4" />
                  <span>11 HARI TUNTAS</span>
                </span>
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#141414]">
                  BENDERA SUDAH DI PUNCAK. MERDEKA!
                </h3>
                <p className="text-sm sm:text-base text-[#141414]">
                  Semua hadiah dari hari ke-3, ke-7, dan ke-11 sudah terbuka. Salin ketiga kode di bawah ini lalu tukarkan di dalam game!
                </p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <a
                    href={APP_CONFIG.itchIoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poster-btn bg-[#C1121F] text-[#FFFFFF] px-5 py-3 text-sm uppercase"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    <span>Unduh Game di itch.io</span>
                  </a>
                  <a
                    href="#redeem"
                    className="poster-btn bg-[#F5F0E6] text-[#141414] px-5 py-3 text-sm uppercase"
                  >
                    Panduan Redeem
                  </a>
                </div>
              </div>
            ) : !eventOpen ? (
              /* Event Closed (F-43) */
              <div className="space-y-4">
                <span className="inline-block bg-[#141414] text-[#FFFFFF] px-3 py-1 font-mono-code text-xs uppercase font-bold">
                  Event Ditutup
                </span>
                <h3 className="font-display text-3xl uppercase">
                  PERIODE CHECK-IN TELAH BERAKHIR
                </h3>
                <p className="text-sm sm:text-base text-[#141414]">
                  Tombol check-in sudah dinonaktifkan. Kode hadiah yang sudah sempat terbuka tetap dapat dilihat dan disalin di bawah ini.
                </p>
              </div>
            ) : (
              /* Active User: Either Checked-In Today or Ready to Check-In */
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 font-mono-code text-xs uppercase font-bold border-2 border-[#141414] ${
                      checkedInToday
                        ? 'bg-[#141414] text-[#FFFFFF]'
                        : 'bg-[#F5F0E6] text-[#C1121F]'
                    }`}
                  >
                    {checkedInToday ? 'Hari ini sudah check-in' : 'Belum check-in hari ini'}
                  </span>

                  <span className="font-mono-code text-xs text-[#6B665E]">
                    Zona waktu: {progress?.timezone}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#141414]">
                    {checkedInToday
                      ? 'SUDAH CHECK-IN. SAMPAI BESOK.'
                      : completedDays === 0
                      ? 'SIAP CHECK-IN HARI KE-1'
                      : `LANJUTKAN KE HARI ${completedDays + 1}`}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#141414]">
                    {checkedInToday
                      ? progress?.nextAvailable?.label ||
                        'Check-in berikutnya tersedia besok setelah pukul 00.00 waktu setempat.'
                      : 'Tekan tombol di bawah sekali hari ini untuk menaikkan bendera satu langkah.'}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    disabled={checkedInToday || checkInMutation.isPending}
                    onClick={() => checkInMutation.mutate()}
                    className={`poster-btn w-full sm:w-auto px-7 py-4 text-base sm:text-lg uppercase tracking-wide ${
                      checkedInToday
                        ? 'bg-[#F5F0E6] text-[#6B665E]'
                        : 'bg-[#C1121F] text-[#FFFFFF]'
                    }`}
                  >
                    {checkedInToday ? (
                      <>
                        <CheckIcon className="w-5 h-5" />
                        <span>Sudah Check-In Hari Ini</span>
                      </>
                    ) : checkInMutation.isPending ? (
                      <span>Mencatat Check-In...</span>
                    ) : (
                      <>
                        <FlagIcon className="w-5 h-5" />
                        <span>Check In Hari Ini</span>
                      </>
                    )}
                  </button>
                </div>

                {checkInMutation.isError && (
                  <p role="alert" className="text-sm font-semibold text-[#C1121F]">
                    {checkInMutation.error?.message || 'Belum berhasil. Coba lagi.'}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Info strip: No reset rule */}
          <div className="poster-box bg-[#F5F0E6] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <p className="font-medium text-[#141414]">
              <strong>Aturan:</strong> Maksimal 1 check-in per hari kalender. Bolong beberapa hari{' '}
              <span className="underline decoration-[#C1121F] decoration-2">tidak mereset</span> progresmu.
            </p>
            <a
              href="#redeem"
              className="font-mono-code text-xs font-bold uppercase text-[#C1121F] hover:underline shrink-0"
            >
              Cara Redeem →
            </a>
          </div>
        </div>
      </div>

      {/* 3 Reward Ticket Cards */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#141414]">
            KODE REWARD (HARI 3, 7, 11)
          </h3>
          <a
            href="#redeem"
            className="text-xs font-mono-code uppercase font-bold underline underline-offset-4 hover:text-[#C1121F]"
          >
            Lihat panduan masukkan kode di game
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rewards.map((reward) => (
            <RewardCard
              key={reward.day}
              reward={reward}
              isNewlyUnlocked={newlyUnlockedDay === reward.day}
              onCopySuccess={(day) =>
                onNotify?.(`Kode Hari ${day} tersalin ke clipboard!`)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
