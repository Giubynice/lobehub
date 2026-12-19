'use client';

import { HelpCircle } from 'lucide-react';
import { memo, useCallback, useEffect, useState } from 'react';

import { EcoSurveyPopup } from './EcoSurveyPopup';
import { startEcoTour } from './ecoTour';
import { EcoWelcomeModal } from './EcoWelcomeModal';

const ONBOARDING_STATUS_KEY = 'ecolens_onboarding_status';
const OPEN_EVENT = 'ecolens:open-onboarding';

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
      background: 'transparent',
      border: '1px solid rgba(16, 185, 129, 0.35)',
      borderRadius: 8,
      color: '#10b981',
      cursor: 'pointer',
      display: 'inline-flex',
      height: 32,
      justifyContent: 'center',
      width: 32,
    }}
  >
    <HelpCircle size={18} />
  </button>
));

EcoHelpButton.displayName = 'EcoHelpButton';

export const EcoOnboarding = memo(() => {
  const [modalOpen, setModalOpen] = useState(false);
  const [tourRunning, setTourRunning] = useState(false);

  useEffect(() => {
    try {
      const status = localStorage.getItem(ONBOARDING_STATUS_KEY);
      if (!status) setModalOpen(true);
    } catch {}

    const handleOpen = () => setModalOpen(true);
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

    // Đợi AnimatePresence đóng modal xong mới khoanh sáng nút
    window.setTimeout(() => {
      startEcoTour(() => setTourRunning(false));
    }, 240);
  }, [markStatus]);

  return (
    <>
      <EcoWelcomeModal
        open={modalOpen}
        onClose={handleClose}
        onStartTour={handleStartTour}
      />
      <EcoSurveyPopup isOnboardingActive={modalOpen || tourRunning} />
    </>
  );
});

EcoOnboarding.displayName = 'EcoOnboarding';
