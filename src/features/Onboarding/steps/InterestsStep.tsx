'use client';

import { memo, useEffect, useRef } from 'react';

interface InterestsStepProps {
  onBack: () => void;
  onNext: () => void;
}

const InterestsStep = memo<InterestsStepProps>(({ onNext }) => {
  const skippedRef = useRef(false);

  useEffect(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    onNext();
  }, [onNext]);

  return null;
});

InterestsStep.displayName = 'InterestsStep';

export default InterestsStep;
