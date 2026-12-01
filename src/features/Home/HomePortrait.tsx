import { createStaticStyles } from '@lobehub/ui';
import { memo } from 'react';

import { useAgentStore } from '@/store/agent';

import { useResolvedHomeAgentId } from './AgentSelect/useResolvedHomeAgentId';
import { HOME_PORTRAIT_INSET } from './portraitFraming';

const styles = createStaticStyles(({ css }) => ({
  image: css`
    pointer-events: none;

    position: absolute;
    inset-block-end: var(--home-portrait-overlap);
    inset-inline-end: ${HOME_PORTRAIT_INSET}px;

    width: var(--home-portrait-width);
    height: var(--home-portrait-height);

    object-fit: contain;
    object-position: bottom;
  `,
  root: css`
    position: relative;
    height: 100%;
  `,
}));

const HomePortrait = memo(() => {
  const { agentId } = useResolvedHomeAgentId();
  const useFetchAgentConfig = useAgentStore((s) => s.useFetchAgentConfig);
  useFetchAgentConfig(true, agentId ?? '');

  const hero = '/ecolens-mascot.png';

  return (
    <div className={styles.root}>
      <img aria-hidden alt="" className={styles.image} key={hero} src={hero} />
    </div>
  );
});

export default HomePortrait;
