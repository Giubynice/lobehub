'use client';

import { useCallback, useEffect, useState } from 'react';

const VISIT_COUNT_KEY = 'ecolens_visit_count';
const SURVEY_DONE_KEY = 'ecolens_survey_done';
const SURVEY_NEXT_AT_KEY = 'ecolens_survey_next_at';
const SESSION_FLAG_KEY = 'ecolens_session_counted';

const INITIAL_THRESHOLD = 10;
const SNOOZE_STEP = 10;

export function useEcoSurvey(isOnboardingActive: boolean) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      // Đã đánh giá -> ngừng hiện vĩnh viễn
      if (localStorage.getItem(SURVEY_DONE_KEY) === 'true') {
        setShouldShow(false);
        return;
      }

      // 1 phiên mở app chỉ tăng biến đếm đúng 1 lần (chống cộng đúp khi reload)
      let count = Number(localStorage.getItem(VISIT_COUNT_KEY) || '0');
      if (!Number.isFinite(count) || count < 0) count = 0;

      if (!sessionStorage.getItem(SESSION_FLAG_KEY)) {
        count += 1;
        localStorage.setItem(VISIT_COUNT_KEY, String(count));
        sessionStorage.setItem(SESSION_FLAG_KEY, '1');
      }

      let nextAt = Number(localStorage.getItem(SURVEY_NEXT_AT_KEY) || String(INITIAL_THRESHOLD));
      if (!Number.isFinite(nextAt) || nextAt <= 0) nextAt = INITIAL_THRESHOLD;

      // Không bật trùng lúc onboarding đang chạy
      if (!isOnboardingActive && count >= nextAt) {
        setShouldShow(true);
      } else {
        setShouldShow(false);
      }
    } catch {
      // Tránh lỗi khi trình duyệt chặn storage (chế độ ẩn danh nghiêm ngặt)
    }
  }, [isOnboardingActive]);

  const markAsDone = useCallback(() => {
    try {
      localStorage.setItem(SURVEY_DONE_KEY, 'true');
    } catch {}
    setShouldShow(false);
  }, []);

  const snooze = useCallback(() => {
    try {
      const currentCount = Number(localStorage.getItem(VISIT_COUNT_KEY) || '0');
      const nextAt = Math.max(currentCount, 0) + SNOOZE_STEP;
      localStorage.setItem(SURVEY_NEXT_AT_KEY, String(nextAt));
    } catch {}
    setShouldShow(false);
  }, []);

  return { markAsDone, shouldShow, snooze };
}
