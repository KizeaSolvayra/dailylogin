import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../lib/config.js';

export function PrivacyPage() {
  return (
    <main className="min-h-[82vh] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          to="/"
          className="poster-btn bg-[#FFFFFF] text-[#141414] px-4 py-2 text-xs font-mono-code uppercase"
        >
          ← Kembali ke Beranda
        </Link>
      </div>

      <article className="poster-box bg-[#FFFFFF] p-6 sm:p-10 space-y-6">
        <div className="border-b-2 border-[#141414] pb-4">
          <span className="font-mono-code text-xs uppercase tracking-widest bg-[#C1121F] text-[#FFFFFF] px-2.5 py-1 inline-block mb-3">
            PRIVASI PENGGUNA
          </span>
          <h1 className="font-display text-4xl sm:text-5xl uppercase text-[#141414]">
            KEBIJAKAN PRIVASI
          </h1>
        </div>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase">1. Data yang Kami Simpan</h2>
          <p className="text-sm sm:text-base text-[#141414]">
            Saat Anda masuk menggunakan akun Google, kami hanya menyimpan data dasar yang dibutuhkan agar sistem daily check-in berfungsi:
          </p>
          <ul className="list-disc pl-6 text-sm sm:text-base space-y-1">
            <li>ID unik akun Google, nama tampilan, alamat email, dan URL foto profil.</li>
            <li>Zona waktu lokal Anda saat mendaftar (untuk menentukan pergantian hari check-in).</li>
            <li>Catatan tanggal dan urutan hari check-in Anda (maksimal 11 hari).</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase">2. Tujuan Penggunaan</h2>
          <p className="text-sm sm:text-base text-[#141414]">
            Data tersebut hanya digunakan untuk mengenali akun Anda, mencatat progres check-in 11 hari, dan menampilkan kode hadiah game ketika syarat hari tercapai. Kami tidak menjual, menyewakan, atau membagikan data Anda ke pihak ketiga.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase">3. Sesi & Cookie</h2>
          <p className="text-sm sm:text-base text-[#141414]">
            Kami menggunakan satu cookie sesi (<code>httpOnly</code>) untuk menjaga status login Anda agar tetap masuk selama maksimal 7 hari atau sampai Anda menekan tombol Keluar.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase">4. Penghapusan Akun & Data</h2>
          <p className="text-sm sm:text-base text-[#141414]">
            Anda dapat menghapus akun beserta seluruh riwayat check-in kapan saja melalui menu <strong>Profil → Hapus Akun & Data</strong>. Data Anda akan langsung terhapus permanen dari database kami. Untuk pertanyaan lain, hubungi{' '}
            <a
              href={`mailto:${APP_CONFIG.contactEmail}`}
              className="underline font-semibold text-[#C1121F]"
            >
              {APP_CONFIG.contactEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
