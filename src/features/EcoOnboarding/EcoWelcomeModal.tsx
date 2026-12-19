'use client';

import { Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { memo, useEffect, useRef, useState } from 'react';

import { ECO_HUB_URL } from './ecoTour';

// ĐỔI ĐÚNG TÊN FILE .mp4 trong thư mục public/ (phân biệt HOA/thường, KHÔNG ghi /public)
// Ví dụ file là public/eco-hub-intro.mp4 -> '/eco-hub-intro.mp4'
const INTRO_VIDEO_URL = '/eco-hub-intro.mp4';

type ModalStep = 'video' | 'welcome';

interface EcoWelcomeModalProps {
  onClose: () => void;
  onStartTour: () => void;
  open: boolean;
}

const IntroVideoPlayer = memo(() => {
  const [isMuted, setIsMuted] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Chạy đúng lúc <video> vừa mount sau animation mode="wait"
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const video = videoRef.current;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        if (video.volume === 0) video.volume = 1;
        video.play().catch(() => {});
      }
    }
  };

  if (errorMsg) {
    return (
      <div
        style={{
          backgroundColor: '#0f2419',
          border: '1px solid rgba(248, 113, 113, 0.45)',
          borderRadius: 12,
          color: '#fecaca',
          fontSize: 13,
          lineHeight: 1.5,
          marginBottom: 12,
          padding: '16px 14px',
        }}
      >
        {errorMsg}
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#0f2419',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <video
        autoPlay
        controls
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        ref={videoRef}
        src={INTRO_VIDEO_URL}
        onCanPlay={() => setErrorMsg(null)}
        onError={(e) => {
          const code = e.currentTarget.error?.code;
          setErrorMsg(
            code === 4
              ? `Không tìm thấy hoặc sai định dạng file (${INTRO_VIDEO_URL}). Kiểm tra lại tên file chính xác trong public/ (MP4 H.264).`
              : `Không phát được video (${INTRO_VIDEO_URL}${code ? `, mã lỗi ${code}` : ''}).`,
          );
        }}
        onVolumeChange={(e) => {
          setIsMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
        }}
        style={{
          backgroundColor: '#0f2419',
          display: 'block',
          maxHeight: 280,
          objectFit: 'contain',
          width: '100%',
        }}
      />
      <button
        aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
        type="button"
        onClick={handleToggleMute}
        style={{
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 999,
          color: '#fff',
          cursor: 'pointer',
          display: 'flex',
          fontSize: 12,
          gap: 4,
          padding: '5px 10px',
          position: 'absolute',
          right: 8,
          top: 8,
        }}
      >
        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        <span>{isMuted ? 'Bật tiếng' : 'Tắt tiếng'}</span>
      </button>
    </div>
  );
});

IntroVideoPlayer.displayName = 'IntroVideoPlayer';

export const EcoWelcomeModal = memo<EcoWelcomeModalProps>(({ onClose, onStartTour, open }) => {
  const [step, setStep] = useState<ModalStep>('welcome');

  useEffect(() => {
    if (open) {
      setStep('welcome');
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            inset: 0,
            justifyContent: 'center',
            padding: 16,
            position: 'fixed',
            zIndex: 1100,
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
              maxHeight: '90vh',
              maxWidth: 440,
              overflowY: 'auto',
              padding: 20,
              position: 'relative',
              width: '100%',
            }}
          >
            {/* Nút X: đóng hẳn vào thẳng khung chat */}
            <button
              aria-label="Đóng và vào khung chat"
              type="button"
              onClick={onClose}
              style={{
                alignItems: 'center',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: 999,
                color: '#d1fae5',
                cursor: 'pointer',
                display: 'flex',
                height: 32,
                justifyContent: 'center',
                position: 'absolute',
                right: 12,
                top: 12,
                width: 32,
              }}
            >
              <X size={16} />
            </button>

            <AnimatePresence mode="wait">
              {step === 'welcome' ? (
                <motion.div
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  initial={{ opacity: 0, x: 12 }}
                  key="welcome"
                  transition={{ duration: 0.18 }}
                >
                  <div
                    style={{
                      color: '#34d399',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      marginBottom: 6,
                      textTransform: 'uppercase',
                    }}
                  >
                    THPT Trần Quý Cáp · Cuộc thi Xanh
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 32px 10px 0' }}>
                    Chào mừng đến với EcoLens AI
                  </h2>
                  <p
                    style={{
                      color: '#d1fae5',
                      fontSize: 14,
                      lineHeight: 1.55,
                      margin: '0 0 18px',
                    }}
                  >
                    Hỏi nhanh luật/mức phạt, soi ảnh rác & cây xanh, nhận nhiệm vụ tuần và đua Top
                    1–2–3 cho Chi đoàn tại <strong>ec0lens.vercel.app</strong>.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setStep('video')}
                      style={{
                        backgroundColor: '#10b981',
                        border: 'none',
                        borderRadius: 10,
                        color: '#052e16',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 700,
                        padding: '11px 14px',
                      }}
                    >
                      Bắt đầu hướng dẫn (30 giây)
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={onClose}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: 10,
                        color: '#e5e7eb',
                        cursor: 'pointer',
                        fontSize: 14,
                        padding: '10px 14px',
                      }}
                    >
                      Vào thẳng khung chat
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  initial={{ opacity: 0, x: 12 }}
                  key="video"
                  transition={{ duration: 0.18 }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 32px 10px 0' }}>
                    Cách đua Top 1–2–3 trên EcoLens Hub
                  </h3>

                  <IntroVideoPlayer />

                  <ol
                    style={{
                      color: '#d1fae5',
                      fontSize: 13,
                      lineHeight: 1.55,
                      margin: '0 0 14px',
                      paddingLeft: 18,
                    }}
                  >
                    <li>Nhận nhiệm vụ tuần từ EcoLens AI.</li>
                    <li>Thực hiện hành động xanh & chụp ảnh/video minh chứng.</li>
                    <li>Nộp qua Form để cộng XP tạm tính (kg CO₂) cho Chi đoàn.</li>
                  </ol>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={onStartTour}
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
                      Tiếp tục: Xem nhanh các nút
                    </motion.button>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <a
                        href={ECO_HUB_URL}
                        rel="noopener noreferrer"
                        target="_blank"
                        style={{
                          backgroundColor: 'rgba(16, 185, 129, 0.14)',
                          border: '1px solid rgba(16, 185, 129, 0.35)',
                          borderRadius: 10,
                          color: '#a7f3d0',
                          flex: 1,
                          fontSize: 13,
                          fontWeight: 600,
                          padding: '9px 10px',
                          textAlign: 'center',
                          textDecoration: 'none',
                        }}
                      >
                        Mở EcoLens Hub
                      </a>

                      <button
                        type="button"
                        onClick={onClose}
                        style={{
                          backgroundColor: 'transparent',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: 10,
                          color: '#e5e7eb',
                          cursor: 'pointer',
                          fontSize: 13,
                          padding: '9px 12px',
                        }}
                      >
                        Bỏ qua
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

EcoWelcomeModal.displayName = 'EcoWelcomeModal';
