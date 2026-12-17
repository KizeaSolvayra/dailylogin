import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import { GoogleSignInButton } from './GoogleSignInButton.jsx';
import { LogoutIcon, TrashIcon, UserIcon } from './Icons.jsx';

export function ProfileModal({ isOpen, onClose, onNotify }) {
  const { user, isAuthenticated, logout, deleteAccount } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const handleLogout = async () => {
    setBusy(true);
    try {
      await logout();
      onNotify?.('Kamu telah keluar dari akun.');
      onClose();
    } catch (err) {
      onNotify?.(err?.message || 'Gagal keluar.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deleteAccount();
      setConfirmDelete(false);
      onNotify?.('Akun dan seluruh riwayat check-in telah dihapus.');
      onClose();
    } catch (err) {
      onNotify?.(err?.message || 'Gagal menghapus akun.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#141414]/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="poster-box bg-[#F5F0E6] text-[#141414] w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#141414] pb-3 mb-5">
          <h2 id="profile-modal-title" className="font-display text-2xl uppercase">
            {isAuthenticated ? 'PROFIL PEJUANG' : 'MASUK AKUN'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="poster-btn bg-[#FFFFFF] text-[#141414] px-3 py-1 text-xs font-mono-code"
          >
            TUTUP
          </button>
        </div>

        {!isAuthenticated ? (
          <div className="space-y-4">
            <p className="text-sm text-[#141414]">
              Masuk dengan akun Google untuk menyimpan progres 11 hari dan membuka kode hadiah game.
            </p>
            <GoogleSignInButton
              onSuccess={() => {
                onNotify?.('Berhasil masuk! Siap melakukan check-in.');
                onClose();
              }}
              onError={(msg) => onNotify?.(msg, 'error')}
            />
            <p className="text-xs text-[#6B665E]">
              Kami hanya menyimpan ID Google, nama, email, foto profil, dan zona waktu Anda.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-4 bg-[#FFFFFF] border-2 border-[#141414] p-3">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 border-2 border-[#141414] object-cover shrink-0"
                />
              ) : (
                <div className="w-12 h-12 bg-[#141414] text-[#FFFFFF] flex items-center justify-center shrink-0">
                  <UserIcon className="w-6 h-6" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-bold text-base truncate">{user.name}</p>
                <p className="text-xs text-[#6B665E] truncate">{user.email}</p>
                <p className="text-[11px] font-mono-code text-[#141414] mt-0.5">
                  Zona waktu: {user.timezone}
                </p>
              </div>
            </div>

            {!confirmDelete ? (
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleLogout}
                  className="poster-btn bg-[#FFFFFF] text-[#141414] px-4 py-2.5 text-sm uppercase w-full"
                >
                  <LogoutIcon className="w-4 h-4" />
                  <span>Keluar</span>
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmDelete(true)}
                  className="poster-btn bg-[#141414] text-[#FFFFFF] px-4 py-2.5 text-sm uppercase w-full"
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>Hapus Akun & Data</span>
                </button>
              </div>
            ) : (
              <div className="bg-[#FFFFFF] border-2 border-[#C1121F] p-4 space-y-3">
                <p className="text-sm font-bold text-[#C1121F]">
                  Yakin ingin menghapus akun?
                </p>
                <p className="text-xs text-[#141414]">
                  Seluruh progres hari check-in Anda akan dihapus permanen. Jika masuk lagi nanti, hitungan dimulai ulang dari awal.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleDelete}
                    className="poster-btn bg-[#C1121F] text-[#FFFFFF] px-3 py-2 text-xs uppercase flex-1"
                  >
                    {busy ? 'Menghapus...' : 'Ya, Hapus Permanen'}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setConfirmDelete(false)}
                    className="poster-btn bg-[#F5F0E6] text-[#141414] px-3 py-2 text-xs uppercase"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
