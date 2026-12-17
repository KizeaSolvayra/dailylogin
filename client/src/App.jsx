import { useCallback, useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth.jsx';
import { useProgress } from './hooks/useProgress.js';
import { Navbar } from './components/Navbar.jsx';
import { ProfileModal } from './components/ProfileModal.jsx';
import { Toast } from './components/Toast.jsx';
import { HeroSection } from './sections/HeroSection.jsx';
import { CheckInSection } from './sections/CheckInSection.jsx';
import { StorySection } from './sections/StorySection.jsx';
import { RedeemSection } from './sections/RedeemSection.jsx';
import { Footer } from './sections/Footer.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';

function HomePage({ onNotify }) {
  return (
    <main>
      <HeroSection onNotify={onNotify} />
      <CheckInSection onNotify={onNotify} />
      <StorySection />
      <RedeemSection />
    </main>
  );
}

function AppShell() {
  const { isAuthenticated } = useAuth();
  const progressQuery = useProgress();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const completedDays = isAuthenticated
    ? progressQuery.data?.completedDays ?? 0
    : null;

  return (
    <div className="min-h-screen lg:pl-20 bg-[#F5F0E6] text-[#141414]">
      <Navbar
        completedDays={completedDays}
        onOpenAuthModal={() => setProfileModalOpen(true)}
      />

      <Routes>
        <Route path="/" element={<HomePage onNotify={notify} />} />
        <Route path="/privasi" element={<PrivacyPage />} />
        <Route path="*" element={<HomePage onNotify={notify} />} />
      </Routes>

      <Footer />

      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onNotify={notify}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
