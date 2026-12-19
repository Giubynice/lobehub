import { memo } from 'react';

export const useRecommendationsVisible = (): boolean => false;

interface RecommendationsProps {
  variant?: 'default' | 'main' | 'rail';
}

const Recommendations = memo<RecommendationsProps>(() => null);

Recommendations.displayName = 'Recommendations';

export default Recommendations;
