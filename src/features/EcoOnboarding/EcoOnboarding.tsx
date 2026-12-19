'use client';

import { HelpCircle } from 'lucide-react';
import { memo, useCallback, useEffect, useState } from 'react';

import { EcoSurveyPopup } from './EcoSurveyPopup';
import { startEcoTour } from './ecoTour';
import { EcoWelcomeModal } from './EcoWelcomeModal';

const ONBOARDING_STATUS_KEY = 'ecolens_onboarding_status';
const OPEN_EVENT = 'ecolens:open-onboarding';

function isLobeOnboardingPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.toLowerCase().includes('/onboarding');
}

export function openEcoOnboarding() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export const EcoHelpButton = memo(() => (
  <button
    aria-label="Xem lại hướng dẫn EcoLens"
    data-eco-tour="eco-help"
    title="Xem lại hướng dẫn"
    type="button"
    onClick={openEcoOnboarding}
    style={{
      alignItems: 'center',
      backdropFilter: 'blur(8px)',
      background: 'rgba(10, 42, 29, 0.85)',
      border: '1px solid rgba(52, 211, 153, 0.45)',
      borderRadius: '999px',
      bottom: 16,
      boxShadow: '0 6px 18px rgba(0, 0, 0, 0.3)',
      color: '#34d399',
      cursor: 'pointer',
      display: 'inline-flex',
      height: 36,
      justifyContent: 'center',
      position: 'fixed',
      right: 64,
      WebkitBackdropFilter: 'blur(8px)',
      width: 36,
      zIndex: 999,
    }}
  >
    <HelpCircle size={19} />
  </button>
));

EcoHelpButton.displayName = 'EcoHelpButton';

export const EcoOnboarding = memo(() => {
  const [inLobeOnboarding, setInLobeOnboarding] = useState(() => isLobeOnboardingPath());
  const [modalOpen, setModalOpen] = useState(false);
  const [tourRunning, setTourRunning] = useState(false);

  // Theo dõi URL khi chuyển trang trong SPA (từ /onboarding sang màn chính)
  useEffect(() => {
    const syncPath = () => setInLobeOnboarding(isLobeOnboardingPath());
    syncPath();

    window.addEventListener('popstate', syncPath);
    const timer = window.setInterval(syncPath, 500);

    return () => {
      window.removeEventListener('popstate', syncPath);
      window.clearInterval(timer);
    };
  }, []);

  // Chỉ mở EcoWelcomeModal sau khi đã rời trang onboarding mặc định của LobeHub
  useEffect(() => {
    if (inLobeOnboarding) {
      setModalOpen(false);
      return;
    }

    try {
      const status = localStorage.getItem(ONBOARDING_STATUS_KEY);
      if (!status) setModalOpen(true);
    } catch {}
  }, [inLobeOnboarding]);

  // Lắng nghe nút ? để mở lại hướng dẫn bất kỳ lúc nào
  useEffect(() => {
    const handleOpen = () => {
      if (!isLobeOnboardingPath()) setModalOpen(true);
    };
    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  const markStatus = useCallback((status: 'done' | 'skipped') => {
    try {
      localStorage.setItem(ONBOARDING_STATUS_KEY, status);
    } catch {}
  }, []);

  const handleClose = useCallback(() => {
    markStatus('skipped');
    setModalOpen(false);
  }, [markStatus]);

  const handleStartTour = useCallback(() => {
    markStatus('done');
    setModalOpen(false);
    setTourRunning(true);

    window.setTimeout(() => {
      startEcoTour(() => setTourRunning(false));
    }, 240);
  }, [markStatus]);

  return (
    <>
      {!inLobeOnboarding && !modalOpen && <EcoHelpButton />}
      <EcoWelcomeModal
        open={modalOpen && !inLobeOnboarding}
        onClose={handleClose}
        onStartTour={handleStartTour}
      />
      <EcoSurveyPopup isOnboardingActive={inLobeOnboarding || modalOpen || tourRunning} />
    </>
  );
});

EcoOnboarding.displayName = 'EcoOnboarding';
