import { createStaticStyles } from '@lobehub/ui';
import type { ReactNode } from 'react';
import { memo } from 'react';

import { densityVars } from '@/styles/densityVars';

const styles = createStaticStyles(({ css, cssVar }) => ({
  bubble: css`
    overflow: hidden;
    display: block;

    max-width: 100%;
    padding-block: 6px;
    padding-inline: ${densityVars.contentGap};
    border: 1px solid ${cssVar.colorBorderSecondary};
    border-radius: 14px;

    font-size: ${densityVars.fontSize};
    line-height: 1.5;
    color: ${cssVar.colorTextSecondary};

    background: ${cssVar.colorBgContainer};

    html[data-density='compact'] & {
      padding-block: 4px;
      border-radius: 12px;
    }
  `,
  line: css`
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;

    min-height: 24px;
  `,
}));

interface PortraitBubbleProps {
  promo?: ReactNode;
}

const PortraitBubble = memo<PortraitBubbleProps>(({ promo }) => {
  return (
    <div className={styles.bubble}>
      {promo ?? (
        <div className={styles.line}>
          Hôm nay bạn muốn EcoLens AI hỗ trợ gì cho lối sống xanh?
        </div>
      )}
    </div>
  );
});

export default PortraitBubble;
