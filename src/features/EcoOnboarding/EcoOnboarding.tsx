'use client';

import { HelpCircle, PlayCircle, Trophy, Volume2, VolumeX, X } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';

import { EcoSurveyPopup } from './EcoSurveyPopup';
import { startEcoTour } from './ecoTour';
import { EcoWelcomeModal } from './EcoWelcomeModal';

const ONBOARDING_STATUS_KEY = 'ecolens_onboarding_status';
const OPEN_EVENT = 'ecolens:open-onboarding';
const OPEN_VIDEO_EVENT = 'ecolens:open-hub-video';

// Thả file video MP4 (H.264, nên nén < 15MB) vào public/eco-hub-guide.mp4
// hoặc thay dòng này bằng link public Supabase Storage nếu video nặng.
const ECO_HUB_VIDEO_URL = '/eco-hub-guide.mp4';

function isLobeOnboardingPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.toLowerCase().includes('/onboarding');
}

export function openEcoOnboarding() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export function openEcoHubVideo() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_VIDEO_EVENT));
  }
}

interface EcoHubVideoModalProps {
  onClose: () => void;
  open: boolean;
}

const EcoHubVideoModal = memo<EcoHubVideoModalProps>(({ open, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!open) return;

    setMuted(true);
    setVideoError(false);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      const video = videoRef.current;
      if (video) {
        video.muted = next;
        if (!next) video.play().catch(() => {});
      }
      return next;
    });
  }, []);

  if (!open) return null;

  return (
    <div
      aria-labelledby="eco-hub-video-title"
      aria-modal="true"
      role="dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        alignItems: 'center',
        backdropFilter: 'blur(8px)',
        background: 'rgba(4, 10, 7, 0.78)',
        display: 'flex',
        inset: 0,
        justifyContent: 'center',
        padding: 16,
        position: 'fixed',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 10000,
      }}
    >
      <div
        style={{
          background: '#0f1c16',
          border: '1px solid rgba(52, 211, 153, 0.35)',
          borderRadius: 18,
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
          color: '#edf7f1',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          maxHeight: '92vh',
          maxWidth: 640,
          overflowY: 'auto',
          padding: 20,
          position: 'relative',
          width: '100%',
        }}
      >
        <div
          style={{
            alignItems: 'flex-start',
            display: 'flex',
            gap: 12,
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3
              id="eco-hub-video-title"
              style={{ color: '#edf7f1', fontSize: 18, fontWeight: 700, margin: 0 }}
            >
              Hướng dẫn dùng EcoLens Hub
            </h3>
            <p style={{ color: '#9eb8a9', fontSize: 13, margin: '4px 0 0' }}>
              Xem nhanh cách nộp minh chứng xanh và đua Top cùng lớp trong 3 bước.
            </p>
          </div>
          <button
            aria-label="Đóng video hướng dẫn"
            type="button"
            onClick={onClose}
            style={{
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(52, 211, 153, 0.25)',
              borderRadius: '999px',
              color: '#edf7f1',
              cursor: 'pointer',
              display: 'inline-flex',
              flexShrink: 0,
              height: 32,
              justifyContent: 'center',
              width: 32,
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            background: '#060f0a',
            border: '1px solid rgba(52, 211, 153, 0.2)',
            borderRadius: 12,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {videoError ? (
            <div
              style={{
                color: '#9eb8a9',
                fontSize: 13,
                lineHeight: 1.5,
                padding: '32px 16px',
                textAlign: 'center',
              }}
            >
              Chưa tìm thấy file video tại <code>{ECO_HUB_VIDEO_URL}</code>. Bạn có thể bấm nút{' '}
              <strong>Mở EcoLens Hub</strong> bên dưới để vào bảng xếp hạng ngay.
            </div>
          ) : (
            <>
              <video
                autoPlay
                controls
                loop
                muted={muted}
                playsInline
                preload="metadata"
                ref={videoRef}
                src={ECO_HUB_VIDEO_URL}
                onError={() => setVideoError(true)}
                style={{
                  display: 'block',
                  maxHeight: '52vh',
                  objectFit: 'contain',
                  width: '100%',
                }}
              />
              <button
                aria-label={muted ? 'Bật tiếng video' : 'Tắt tiếng video'}
                type="button"
                onClick={handleToggleMute}
                style={{
                  alignItems: 'center',
                  background: 'rgba(6, 15, 10, 0.85)',
                  border: '1px solid rgba(52, 211, 153, 0.4)',
                  borderRadius: 8,
                  color: '#edf7f1',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  fontSize: 12,
                  fontWeight: 600,
                  gap: 6,
                  padding: '5px 10px',
                  position: 'absolute',
                  right: 10,
                  top: 10,
                }}
              >
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {muted ? 'Bật tiếng' : 'Tắt tiếng'}
              </button>
            </>
          )}
        </div>

        <div
          style={{
            background: '#122019',
            border: '1px solid #253d31',
            borderRadius: 12,
            color: '#d4e8dc',
            display: 'flex',
            flexDirection: 'column',
            fontSize: 13,
            gap: 6,
            lineHeight: 1.5,
            padding: '12px 14px',
          }}
        >
          <div>
            <strong>1.</strong> Chat hoặc gửi ảnh rác cho EcoLens AI để nhận{' '}
            <strong>XP tạm tính (kg CO₂)</strong> và bản tóm tắt chuẩn Form.
          </div>
          <div>
            <strong>2.</strong> Bấm <strong>Điền Form-Kiếm XP</strong> ở thanh bên trái để gửi minh
            chứng cho lớp.
          </div>
          <div>
            <strong>3.</strong> Sau khi thầy cô duyệt, điểm lên{' '}
            <strong>Bảng xếp hạng EcoLens Hub</strong> (đua Top 1–2–3 theo mùa 30 ngày).
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            onClick={() => window.location.assign('/eco-hub.html')}
            style={{
              alignItems: 'center',
              background: '#22c55e',
              border: 'none',
              borderRadius: 10,
              color: '#06210f',
              cursor: 'pointer',
              display: 'inline-flex',
              flex: '1 1 180px',
              fontSize: 14,
              fontWeight: 700,
              gap: 8,
              justifyContent: 'center',
              padding: '10px 16px',
            }}
          >
            <Trophy size={16} />
            Mở EcoLens Hub
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: '#172820',
              border: '1px solid #253d31',
              borderRadius: 10,
              color: '#edf7f1',
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: 600,
              padding: '10px 16px',
            }}
          >
            Bắt đầu dùng
          </button>
        </div>
      </div>
    </div>
  );
});

EcoHubVideoModal.displayName = 'EcoHubVideoModal';

export const EcoHelpButton = memo(() => {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  return (
    <div
      ref={wrapperRef}
      style={{
        bottom: 16,
        position: 'fixed',
        right: 64,
        zIndex: 999,
      }}
    >
      {menuOpen && (
        <div
          style={{
            backdropFilter: 'blur(10px)',
            background: 'rgba(15, 28, 22, 0.96)',
            border: '1px solid rgba(52, 211, 153, 0.35)',
            borderRadius: 12,
            bottom: 44,
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            minWidth: 225,
            padding: 6,
            position: 'absolute',
            right: 0,
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openEcoOnboarding();
            }}
            style={{
              alignItems: 'center',
              background: 'transparent',
              border: 'none',
              borderRadius: 8,
              color: '#edf7f1',
              cursor: 'pointer',
              display: 'flex',
              fontSize: 13,
              fontWeight: 600,
              gap: 8,
              padding: '8px 10px',
              textAlign: 'left',
              width: '100%',
            }}
          >
            <HelpCircle size={15} style={{ color: '#34d399', flexShrink: 0 }} />
            Hướng dẫn giao diện
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openEcoHubVideo();
            }}
            style={{
              alignItems: 'center',
              background: 'transparent',
              border: 'none',
              borderRadius: 8,
              color: '#edf7f1',
              cursor: 'pointer',
              display: 'flex',
              fontSize: 13,
              fontWeight: 600,
              gap: 8,
              padding: '8px 10px',
              textAlign: 'left',
              width: '100%',
            }}
          >
            <PlayCircle size={15} style={{ color: '#34d399', flexShrink: 0 }} />
            Video EcoLens Hub
          </button>
        </div>
      )}

      <button
        aria-expanded={menuOpen}
        aria-label="Xem lại hướng dẫn EcoLens"
        data-eco-tour="eco-help"
        title="Hướng dẫn & Video EcoLens Hub"
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        style={{
          alignItems: 'center',
          backdropFilter: 'blur(8px)',
          background: 'rgba(10, 42, 29, 0.85)',
          border: '1px solid rgba(52, 211, 153, 0.45)',
          borderRadius: '999px',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.3)',
          color: '#34d399',
          cursor: 'pointer',
          display: 'inline-flex',
          height: 36,
          justifyContent: 'center',
          WebkitBackdropFilter: 'blur(8px)',
          width: 36,
        }}
      >
        <HelpCircle size={19} />
      </button>
    </div>
  );
});

EcoHelpButton.displayName = 'EcoHelpButton';

export const EcoOnboarding = memo(() => {
  const [inLobeOnboarding, setInLobeOnboarding] = useState(() => isLobeOnboardingPath());
  const [modalOpen, setModalOpen] = useState(false);
  const [tourRunning, setTourRunning] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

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
      setVideoOpen(false);
      return;
    }

    try {
      const status = localStorage.getItem(ONBOARDING_STATUS_KEY);
      if (!status) setModalOpen(true);
    } catch {}
  }, [inLobeOnboarding]);

  // Lắng nghe nút ? để mở lại hướng dẫn hoặc video EcoLens Hub bất kỳ lúc nào
  useEffect(() => {
    const handleOpen = () => {
      if (isLobeOnboardingPath()) return;
      setVideoOpen(false);
      setModalOpen(true);
    };
    const handleOpenVideo = () => {
      if (isLobeOnboardingPath()) return;
      setModalOpen(false);
      setVideoOpen(true);
    };

    window.addEventListener(OPEN_EVENT, handleOpen);
    window.addEventListener(OPEN_VIDEO_EVENT, handleOpenVideo);
    return () => {
      window.removeEventListener(OPEN_EVENT, handleOpen);
      window.removeEventListener(OPEN_VIDEO_EVENT, handleOpenVideo);
    };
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

  const handleCloseVideo = useCallback(() => {
    setVideoOpen(false);
  }, []);

  const handleStartTour = useCallback(() => {
    markStatus('done');
    setModalOpen(false);
    setVideoOpen(false);
    setTourRunning(true);

    window.setTimeout(() => {
      startEcoTour(() => {
        setTourRunning(false);
        setVideoOpen(true);
      });
    }, 240);
  }, [markStatus]);

  return (
    <>
      {!inLobeOnboarding && !modalOpen && !videoOpen && <EcoHelpButton />}
      <EcoWelcomeModal
        open={modalOpen && !inLobeOnboarding}
        onClose={handleClose}
        onStartTour={handleStartTour}
      />
      <EcoHubVideoModal open={videoOpen && !inLobeOnboarding} onClose={handleCloseVideo} />
      <EcoSurveyPopup
        isOnboardingActive={inLobeOnboarding || modalOpen || tourRunning || videoOpen}
      />
    </>
  );
});

EcoOnboarding.displayName = 'EcoOnboarding';
