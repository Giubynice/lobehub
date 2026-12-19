'use client';

import { driver, type DriveStep } from 'driver.js';
import 'driver.js/dist/driver.css';

export const ECOLENS_URL = 'https://ec0lens.vercel.app';
export const ECO_HUB_URL = 'https://ec0lens.vercel.app/eco-hub.html';
export const ECO_FORM_URL = 'https://forms.gle/QgbkNKjDHyDbo2rQ6';

const rawSteps: DriveStep[] = [
  {
    element: '[data-eco-tour="chat-input"]',
    popover: {
      title: '1. Hỏi đáp & tải ảnh tại ec0lens.vercel.app',
      description:
        'Nhập câu hỏi luật/mức phạt hoặc bấm nút tải ảnh để EcoLens soi rác, chẩn đoán cây xanh và gợi ý nhiệm vụ tuần.',
      side: 'top',
      align: 'center',
    },
  },
  {
    element: '[data-eco-tour="opening-questions"]',
    popover: {
      title: '2. Gợi ý nhanh',
      description:
        'Chạm vào câu hỏi có sẵn để hỏi Nghị định 412/2026, nhận nhiệm vụ tuần hoặc chơi đố nhanh 3 câu.',
      side: 'bottom',
      align: 'center',
    },
  },
  {
    element: '[data-eco-tour="eco-form-xp"]',
    popover: {
      title: '3. Điền Form – Kiếm XP',
      description:
        'Làm xong hành động xanh? Copy 5 dòng tóm tắt do EcoLens AI tạo, bấm nút này để nộp minh chứng ảnh/video và cộng XP tạm tính (kg CO₂) cho Chi đoàn.',
      side: 'bottom',
      align: 'center',
    },
  },
  {
    element: '[data-eco-tour="eco-hub"]',
    popover: {
      title: '4. Bảng xếp hạng EcoLens Hub',
      description:
        'Xem trực tiếp bảng xếp hạng Top 1–2–3 của trường và tiến độ duyệt bài tại ec0lens.vercel.app/eco-hub.html.',
      side: 'bottom',
      align: 'center',
    },
  },
  {
    element: '[data-eco-tour="eco-help"]',
    popover: {
      title: '5. Xem lại hướng dẫn bất cứ lúc nào',
      description:
        'Cần xem lại video hướng dẫn ec0lens.vercel.app/eco-hub.html hoặc tour các nút? Bấm vào biểu tượng ? này nhé.',
      side: 'bottom',
      align: 'end',
    },
  },
];

export function startEcoTour(onComplete?: () => void) {
  // Chỉ giữ lại các bước đang tồn tại trên DOM để tránh lỗi trên màn hình nhỏ / đã có tin nhắn
  const activeSteps = rawSteps.filter((step) => {
    if (!step.element || typeof step.element !== 'string') return true;
    return Boolean(document.querySelector(step.element));
  });

  if (activeSteps.length === 0) {
    onComplete?.();
    return null;
  }

  const tourObj = driver({
    animate: true,
    showProgress: true,
    allowClose: true,
    overlayOpacity: 0.65,
    stagePadding: 6,
    stageRadius: 10,
    nextBtnText: 'Tiếp →',
    prevBtnText: '← Quay lại',
    doneBtnText: 'Xong, bắt đầu!',
    progressText: '{{current}} / {{total}}',
    popoverClass: 'ecolens-driver-popover',
    steps: activeSteps,
    onDestroyed: () => {
      onComplete?.();
    },
  });

  tourObj.drive();
  return tourObj;
}
