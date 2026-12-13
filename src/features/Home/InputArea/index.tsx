import { createStaticStyles, Flexbox } from '@lobehub/ui';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { useUploadFiles } from '@/components/DragUploadZone';
import { useHomeDailyBrief } from '@/hooks/useHomeDailyBrief';
import { useInitAgentConfig } from '@/hooks/useInitAgentConfig';
import { useAgentStore } from '@/store/agent';
import { agentByIdSelectors } from '@/store/agent/selectors';
import { useDensity } from '@/styles/density';

import type { HomeMode } from '../types';
import { HOME_INPUT_METRICS, HOME_UPLOAD_CONTEXT_KEY } from './constants';
import { EditorSlot } from './EditorSlot';
import { stripMarkdownLinks } from './hintFormat';
import InputDragUpload from './InputDragUpload';
import { useSend } from './useSend';

const styles = createStaticStyles(({ css }) => ({
  inputSlot: css`
    width: 100%;
    min-height: ${HOME_INPUT_METRICS.loose.reservedHeight}px;

    html[data-density='compact'] & {
      min-height: ${HOME_INPUT_METRICS.compact.reservedHeight}px;
    }
  `,
}));

interface InputAreaProps {
  inputValue: string;
  mode: HomeMode;
  onInputValueChange: (value: string) => void;
  onModeChange: (mode: HomeMode) => void;
  showNewModelShortcuts?: boolean;
}

const InputArea = ({
  inputValue,
  mode,
  onInputValueChange,
  onModeChange,
}: InputAreaProps) => {
  const { t } = useTranslation('home');
  const { density } = useDensity();
  const { agentId, contextSelectionKey, loading, send } = useSend(mode);

  useInitAgentConfig(agentId);

  const isAgentConfigLoading = useAgentStore((s) =>
    agentByIdSelectors.isAgentConfigLoadingById(agentId ?? '')(s),
  );
  const chatInputRef = useRef<HTMLDivElement>(null);

  const resolvedAgentId = agentId ?? '';
  const model = useAgentStore((s) => agentByIdSelectors.getAgentModelById(resolvedAgentId)(s));
  const provider = useAgentStore((s) =>
    agentByIdSelectors.getAgentModelProviderById(resolvedAgentId)(s),
  );
  const { handleUploadFiles } = useUploadFiles({
    agentId: resolvedAgentId,
    contextKey: HOME_UPLOAD_CONTEXT_KEY,
    model,
    provider,
  });

  // Daily-generated input hint paired with the fixed Home greeting.
  const { currentPair } = useHomeDailyBrief();
  const dailyHint = currentPair?.hint ? stripMarkdownLinks(currentPair.hint) : undefined;
  const placeholder =
    mode === 'chat'
      ? dailyHint || t('dashboard.placeholder.chat')
      : t(`dashboard.placeholder.${mode}`);

  const editorSlot = (
    <div className={styles.inputSlot}>
      <EditorSlot
        agentId={agentId}
        contextSelectionKey={contextSelectionKey}
        initialValue={inputValue}
        isAgentConfigLoading={isAgentConfigLoading}
        loading={loading}
        mode={mode}
        placeholder={placeholder}
        send={send}
        onModeChange={onModeChange}
        onValueChange={onInputValueChange}
      />
    </div>
  );

  return (
    <Flexbox>
      <Flexbox ref={chatInputRef}>
        <InputDragUpload
          radius={HOME_INPUT_METRICS[density].radius}
          style={{ position: 'relative', zIndex: 1 }}
          onUploadFiles={handleUploadFiles}
        >
          {editorSlot}
        </InputDragUpload>
      </Flexbox>
    </Flexbox>
  );
};

export default InputArea;
