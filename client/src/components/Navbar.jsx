import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import { BookIcon, FlagIcon, HomeIcon, TicketIcon, UserIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'beranda', num: '01', label: 'Beranda', Icon: HomeIcon },
  { id: 'checkin', num: '02', label: 'Check-In', Icon: FlagIcon },
  { id: 'cerita', num: '03', label: 'Cerita', Icon: BookIcon },
  { id: 'redeem', num: '04', label: 'Redeem', Icon: TicketIcon },
];

export function Navbar({ completedDays = null, onOpenAuthModal }) {
  const { user, isAuthenticated } = useAuth();
  const [activeId, setActiveId] = useState('beranda');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    setActiveId(id);
  };

  return (
    <>
      {/* Desktop Vertical Left Rail (>= 1024px) */}
      <aside
        aria-label="Navigasi utama"
        className="hidden lg:flex fixed top-0 left-0 bottom-0 w-20 z-50 bg-[#141414] text-[#F5F0E6] border-r-4 border-[#141414] flex-col items-center justify-between py-5"
      >
        {/* Top Emblem */}
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          aria-label="Kembali ke beranda"
          className="w-12 h-12 bg-[#F5F0E6] text-[#141414] border-2 border-[#F5F0E6] flex flex-col items-center justify-center cursor-pointer hover:bg-[#C1121F] hover:text-[#FFFFFF] transition-colors"
        >
          <span className="font-display text-xl leading-none">17</span>
          <span className="font-mono-code text-[9px] font-bold tracking-widest">
            AGST
          </span>
        </button>

        {/* Rotated 90deg numbered links */}
        <nav className="flex flex-col items-center gap-6" aria-label="Seksi halaman">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className="relative group h-20 w-12 flex items-center justify-center cursor-pointer"
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-1.5 bg-[#C1121F]"
                  />
                )}
                <span
                  className={`-rotate-90 whitespace-nowrap font-mono-code text-xs uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'text-[#FFFFFF] font-bold'
                      : 'text-[#F5F0E6]/65 group-hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.num} {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Progress & Always-Visible Login/Profile */}
        <div className="flex flex-col items-center gap-3 w-full px-2">
          {isAuthenticated && typeof completedDays === 'number' && (
            <div
              title={`Progres: Hari ${completedDays} dari 11`}
              className="w-full text-center py-1 bg-[#C1121F] text-[#FFFFFF] font-mono-code text-[11px] font-bold"
            >
              {completedDays}/11
            </div>
          )}

          <button
            type="button"
            onClick={onOpenAuthModal}
            aria-label={isAuthenticated ? 'Buka menu profil' : 'Masuk dengan Google'}
            className="w-12 h-12 border-2 border-[#F5F0E6] bg-[#141414] text-[#FFFFFF] hover:bg-[#C1121F] flex items-center justify-center cursor-pointer transition-colors"
          >
            {isAuthenticated && user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="flex flex-col items-center">
                <UserIcon className="w-5 h-5" />
                {!isAuthenticated && (
                  <span className="font-mono-code text-[9px] uppercase mt-0.5">
                    Masuk
                  </span>
                )}
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (< 1024px) */}
      <nav
        aria-label="Navigasi seluler"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#141414] text-[#F5F0E6] border-t-4 border-[#141414] grid grid-cols-5"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = location.pathname === '/' && activeId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavClick(id)}
              aria-current={isActive ? 'location' : undefined}
              className={`min-h-[56px] flex flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold cursor-pointer ${
                isActive ? 'bg-[#C1121F] text-[#FFFFFF]' : 'text-[#F5F0E6]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenAuthModal}
          aria-label={isAuthenticated ? 'Menu profil' : 'Masuk akun'}
          className="min-h-[56px] flex flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold bg-[#F5F0E6] text-[#141414] border-l-2 border-[#141414] cursor-pointer"
        >
          {isAuthenticated && user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-5 h-5 border border-[#141414] object-cover"
            />
          ) : (
            <UserIcon className="w-4 h-4" />
          )}
          <span>{isAuthenticated ? 'Profil' : 'Masuk'}</span>
        </button>
      </nav>
    </>
  );
}
