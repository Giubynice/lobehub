'use client';

export const ECOLENS_URL = 'https://ec0lens.vercel.app';
export const ECO_HUB_URL = 'https://ec0lens.vercel.app/eco-hub.html';
export const ECO_FORM_URL = 'https://forms.gle/QgbkNKjDHyDbo2rQ6';

interface EcoTourStep {
  description: string;
  selector: string;
  title: string;
}

const TOUR_STEPS: EcoTourStep[] = [
  {
    description:
      'Gõ câu hỏi về phân loại rác, chăm sóc cây xanh, tra cứu Luật BVMT hoặc tính CO₂ để EcoLens AI hỗ trợ ngay.',
    selector: '[data-eco-tour="chat-input"], textarea, [contenteditable="true"]',
    title: '1. Khung trò chuyện EcoLens AI',
  },
  {
    description:
      'Đính kèm ảnh rác thải hoặc lá cây để AI nhận diện, hướng dẫn phân loại đúng quy định và gợi ý cách xử lý sinh học.',
    selector: '[data-eco-tour="upload-btn"]',
    title: '2. Gửi ảnh nhận diện',
  },
  {
    description:
      'Chọn các chủ đề sống xanh, tạo báo cáo tác động môi trường hoặc chuyển đổi nhanh giữa các chế độ hỗ trợ.',
    selector: '[data-eco-tour="agent-menu"], aside',
    title: '3. Thanh điều hướng & Agent',
  },
  {
    description:
      'Theo dõi tiến độ thi đua, gửi minh chứng hoạt động xanh và đua Top tại cổng EcoLens Hub.',
    selector: '[data-eco-tour="eco-hub"]',
    title: '4. EcoLens Hub & Đua Top',
  },
  {
    description:
      'Bấm nút dấu hỏi (?) bất kỳ lúc nào để mở lại video hướng dẫn và tour giới thiệu này.',
    selector: '[data-eco-tour="eco-help"]',
    title: '5. Xem lại hướng dẫn',
  },
];

const OVERLAY_ID = 'ecolens-tour-overlay';
const HIGHLIGHT_ID = 'ecolens-tour-highlight';
const POPOVER_ID = 'ecolens-tour-popover';

let activeCleanup: (() => void) | null = null;

function removeExistingTour() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  document.getElementById(OVERLAY_ID)?.remove();
  document.getElementById(HIGHLIGHT_ID)?.remove();
  document.getElementById(POPOVER_ID)?.remove();
}

function findTarget(selector: string): HTMLElement | null {
  try {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return el;
  } catch {
    return null;
  }
}

export function startEcoTour(onComplete?: () => void) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    onComplete?.();
    return null;
  }

  removeExistingTour();

  let currentIndex = 0;
  let finished = false;

  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;
  Object.assign(overlay.style, {
    background: 'rgba(2, 18, 12, 0.58)',
    inset: '0',
    position: 'fixed',
    zIndex: '9998',
  });

  const highlight = document.createElement('div');
  highlight.id = HIGHLIGHT_ID;
  Object.assign(highlight.style, {
    border: '2px solid #34d399',
    borderRadius: '12px',
    boxShadow: '0 0 0 9999px rgba(2, 18, 12, 0.58), 0 0 20px rgba(52, 211, 153, 0.45)',
    display: 'none',
    pointerEvents: 'none',
    position: 'fixed',
    transition: 'all 0.22s ease',
    zIndex: '9999',
  });

  const popover = document.createElement('div');
  popover.id = POPOVER_ID;
  popover.className = 'ecolens-driver-popover';
  Object.assign(popover.style, {
    backgroundColor: '#1a3a2a',
    border: '1px solid rgba(16, 185, 129, 0.5)',
    borderRadius: '14px',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
    color: '#f0fdf4',
    fontFamily: 'inherit',
    maxWidth: 'calc(100vw - 32px)',
    padding: '16px',
    position: 'fixed',
    transition: 'top 0.2s ease, left 0.2s ease',
    width: '320px',
    zIndex: '10000',
  });

  document.body.append(overlay, highlight, popover);

  const finish = () => {
    if (finished) return;
    finished = true;
    removeExistingTour();
    onComplete?.();
  };

  const positionPopover = (target: HTMLElement | null) => {
    const pad = 12;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popRect = popover.getBoundingClientRect();

    if (!target) {
      highlight.style.display = 'none';
      overlay.style.background = 'rgba(2, 18, 12, 0.65)';
      popover.style.left = `${Math.max(16, (vw - popRect.width) / 2)}px`;
      popover.style.top = `${Math.max(16, (vh - popRect.height) / 2)}px`;
      return;
    }

    const r = target.getBoundingClientRect();
    overlay.style.background = 'transparent';
    highlight.style.display = 'block';
    highlight.style.left = `${Math.max(4, r.left - 6)}px`;
    highlight.style.top = `${Math.max(4, r.top - 6)}px`;
    highlight.style.width = `${Math.min(vw - 8, r.width + 12)}px`;
    highlight.style.height = `${Math.min(vh - 8, r.height + 12)}px`;

    let left = r.left + r.width / 2 - popRect.width / 2;
    left = Math.max(16, Math.min(left, vw - popRect.width - 16));

    let top = r.bottom + pad;
    if (top + popRect.height > vh - 16) {
      top = r.top - popRect.height - pad;
    }
    if (top < 16) {
      top = Math.max(16, Math.min(vh - popRect.height - 16, r.top + pad));
    }

    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  };

  const renderStep = () => {
    const step = TOUR_STEPS[currentIndex];
    const target = findTarget(step.selector);

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const isFirst = currentIndex === 0;
    const isLast = currentIndex === TOUR_STEPS.length - 1;

    popover.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <div style="color:#34d399;font-size:15px;font-weight:700;line-height:1.3;">${step.title}</div>
        <button id="eco-tour-close" type="button" aria-label="Đóng hướng dẫn" style="background:transparent;border:none;color:#a7f3d0;cursor:pointer;font-size:18px;line-height:1;padding:0 4px;">×</button>
      </div>
      <div style="color:#d1fae5;font-size:13px;line-height:1.55;margin-bottom:14px;">${step.description}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="color:#6ee7b7;font-size:12px;">Bước ${currentIndex + 1}/${TOUR_STEPS.length}</span>
        <div style="display:flex;gap:8px;">
          ${
            isFirst
              ? ''
              : '<button id="eco-tour-prev" type="button" style="background:rgba(16,185,129,0.16);border:1px solid rgba(52,211,153,0.4);border-radius:8px;color:#d1fae5;cursor:pointer;font-size:13px;font-weight:600;padding:6px 12px;">Quay lại</button>'
          }
          <button id="eco-tour-next" type="button" style="background:#10b981;border:none;border-radius:8px;color:#052e16;cursor:pointer;font-size:13px;font-weight:700;padding:6px 14px;">${
            isLast ? 'Hoàn tất' : 'Tiếp theo'
          }</button>
        </div>
      </div>
    `;

    popover.querySelector('#eco-tour-close')?.addEventListener('click', finish);
    popover.querySelector('#eco-tour-prev')?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        renderStep();
      }
    });
    popover.querySelector('#eco-tour-next')?.addEventListener('click', () => {
      if (isLast) {
        finish();
      } else {
        currentIndex += 1;
        renderStep();
      }
    });

    window.requestAnimationFrame(() => positionPopover(target));
  };

  const handleResize = () => {
    const step = TOUR_STEPS[currentIndex];
    positionPopover(findTarget(step.selector));
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      finish();
    } else if (e.key === 'ArrowRight') {
      if (currentIndex < TOUR_STEPS.length - 1) {
        currentIndex += 1;
        renderStep();
      } else {
        finish();
      }
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      currentIndex -= 1;
      renderStep();
    }
  };

  overlay.addEventListener('click', finish);
  window.addEventListener('resize', handleResize);
  window.addEventListener('keydown', handleKeyDown);

  activeCleanup = () => {
    overlay.removeEventListener('click', finish);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('keydown', handleKeyDown);
  };

  renderStep();
  return { destroy: finish };
}
