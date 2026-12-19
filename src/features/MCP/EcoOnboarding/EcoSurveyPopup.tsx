'use client';

import { AnimatePresence, motion } from 'motion/react';
import { memo } from 'react';

import { useEcoSurvey } from './useEcoSurvey';

// Thay bằng link Google Form khảo sát của bro
const SURVEY_FORM_URL = 'https://forms.gle/YOUR_SURVEY_FORM_ID';

interface EcoSurveyPopupProps {
  /** Truyền true khi WelcomeModal / video / driver.js tour đang mở */
  isOnboardingActive: boolean;
}

export const EcoSurveyPopup = memo<EcoSurveyPopupProps>(({ isOnboardingActive }) => {
  const { markAsDone, shouldShow, snooze } = useEcoSurvey(isOnboardingActive);

  const handleOpenSurvey = () => {
    window.open(SURVEY_FORM_URL, '_blank', 'noopener,noreferrer');
    markAsDone();
  };

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            display: 'flex',
            inset: 0,
            justifyContent: 'center',
            padding: 16,
            position: 'fixed',
            zIndex: 1000,
          }}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            style={{
              backgroundColor: '#1a3a2a',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              borderRadius: 16,
              color: '#f0fdf4',
              maxWidth: 380,
              padding: 20,
              width: '100%',
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>
              Cảm nhận của bạn về EcoLens AI
            </h3>
            <p style={{ color: '#d1fae5', fontSize: 14, lineHeight: 1.5, margin: '0 0 16px' }}>
              Bạn đã đồng hành cùng EcoLens qua nhiều phiên rồi. Dành 30 giây góp ý để nhóm cải
              thiện cuộc thi Xanh tại trường tốt hơn nhé!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleOpenSurvey}
                style={{
                  backgroundColor: '#10b981',
                  border: 'none',
                  borderRadius: 10,
                  color: '#052e16',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 700,
                  padding: '10px 14px',
                }}
              >
                Đánh giá ngay (30 giây)
              </motion.button>

              <div style={{ display: 'flex', gap: 8 }}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={snooze}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    borderRadius: 10,
                    color: '#e5e7eb',
                    cursor: 'pointer',
                    flex: 1,
                    fontSize: 13,
                    padding: '9px 12px',
                  }}
                >
                  Để sau
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={markAsDone}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    borderRadius: 10,
                    color: '#a7f3d0',
                    cursor: 'pointer',
                    flex: 1,
                    fontSize: 13,
                    padding: '9px 12px',
                  }}
                >
                  Đã đánh giá
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

EcoSurveyPopup.displayName = 'EcoSurveyPopup';
