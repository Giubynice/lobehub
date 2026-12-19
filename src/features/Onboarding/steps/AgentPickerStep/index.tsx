'use client';

import { memo, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import {
  trackOnboardingCompleted,
  trackOnboardingStepCompleted,
} from '@/services/onboardingMetrics';
import { useUserStore } from '@/store/user';
import { resolvePostOnboardingTargetUrl } from '@/utils/onboardingRedirect';

interface AgentPickerStepProps {
  onBack: () => void;
}

const AgentPickerStep = memo<AgentPickerStepProps>(() => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isAgentSkipEntry = searchParams.get('entry') === 'skip';
  const completionFlow = isAgentSkipEntry ? 'agent' : 'classic';
  const finishOnboarding = useUserStore((s) => s.finishOnboarding);

  const skippedRef = useRef(false);

  useEffect(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;

    const run = async () => {
      await finishOnboarding();
      trackOnboardingStepCompleted({
        action: 'skip',
        entry: isAgentSkipEntry ? 'agent_skip' : 'classic',
        flow: completionFlow,
        selectedCount: 0,
        step: 'agentpicker',
        stepIndex: 4,
      });
      // Restore the original signup target (threaded through onboarding), if any
      const targetUrl = resolvePostOnboardingTargetUrl();
      trackOnboardingCompleted({ flow: completionFlow, targetUrl });
      navigate(targetUrl, { replace: true });
    };

    void run().catch((error) => {
      console.error('[AgentPickerStep] auto-skip failed', error);
    });
  }, [completionFlow, finishOnboarding, isAgentSkipEntry, navigate]);

  return null;
});

AgentPickerStep.displayName = 'AgentPickerStep';

export default AgentPickerStep;
