'use client';

import { Flexbox } from '@lobehub/ui';
import { BotPromptIcon } from '@lobehub/ui/icons';
import {
  ClipboardListIcon,
  DnaIcon,
  MessageSquareHeartIcon,
  MessageSquarePlusIcon,
  SearchIcon,
  TrophyIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import urlJoin from 'url-join';

import NavItem from '@/features/NavPanel/components/NavItem';
import { isMacDesktop } from '@/features/NavPanel/ToggleLeftPanelButton';
import { useSelfLearningSurface } from '@/features/SelfLearning/SurfaceGate/useSelfLearningSurface';
import { useActiveLocation } from '@/hooks/useActiveLocation';
import { useActiveRouteParams } from '@/hooks/useActiveRouteParams';
import { usePermission } from '@/hooks/usePermission';
import { useQueryRoute } from '@/hooks/useQueryRoute';
import { useActionSWR } from '@/libs/swr';
import { topicActionKeys } from '@/libs/swr/keys';
import { useChatStore } from '@/store/chat';
import { topicSelectors } from '@/store/chat/selectors';
import { useGlobalStore } from '@/store/global';
import { isMobileSurface } from '@/utils/mobileSurface';

import { isAgentProfileRoute } from './isAgentProfileRoute';

interface NavProps {
  onOpenProfile: () => void;
  showProfile: boolean;
}

const Nav = ({ onOpenProfile, showProfile }: NavProps) => {
  const { t } = useTranslation('chat');
  const { t: tTopic } = useTranslation('topic');
  const { t: tSelfLearning } = useTranslation('selfLearning');
  const params = useActiveRouteParams();
  const agentId = params.aid;
  const { pathname } = useActiveLocation();
  const isSelfLearningActive = pathname.includes('/self-evolving');
  const isProfileActive = isAgentProfileRoute(pathname) && !isSelfLearningActive;
  const router = useQueryRoute();
  const { allowed: canCreateTopic } = usePermission('create_content');
  const toggleCommandMenu = useGlobalStore((s) => s.toggleCommandMenu);
  const switchTopic = useChatStore((s) => s.switchTopic);
  const [openNewTopicOrSaveTopic] = useChatStore((s) => [s.openNewTopicOrSaveTopic]);
  const isNewTopicSendInFlight = useChatStore(topicSelectors.isNewTopicSendInFlight);
  const { enabled: enableSelfLearning } = useSelfLearningSurface();
  const showSelfLearningEntry = enableSelfLearning && (!showProfile || isMobileSurface());

  const { mutate } = useActionSWR(topicActionKeys.openNewOrSave(), openNewTopicOrSaveTopic);
  const handleNewTopic = () => {
    if (!canCreateTopic || isNewTopicSendInFlight) return;
    if (agentId) {
      router.push(urlJoin('/agent', agentId));
    }
    mutate();
  };

  return (
    <Flexbox gap={1} paddingInline={4}>
      <NavItem
        disabled={!canCreateTopic || isNewTopicSendInFlight}
        icon={MessageSquarePlusIcon}
        title={tTopic('actions.addNewTopic')}
        onClick={handleNewTopic}
      />
      {!isMacDesktop && (
        <NavItem
          icon={SearchIcon}
          title={t('tab.search')}
          onClick={() => toggleCommandMenu(true)}
        />
      )}
      <NavItem
        icon={TrophyIcon}
        title="EcoLens Hub"
        onClick={() => {
          window.location.assign('/eco-hub.html');
        }}
      />
      <NavItem
        icon={ClipboardListIcon}
        title="Điền Form-Kiếm XP"
        onClick={() => {
          window.open('https://forms.gle/QgbkNKjDHyDbo2rQ6', '_blank', 'noopener,noreferrer');
        }}
      />
      <NavItem
        icon={MessageSquareHeartIcon}
        title="Đánh giá & Phản hồi"
        onClick={() => {
          window.open('https://forms.gle/VNyskg8W9wTm9Bhs8', '_blank', 'noopener,noreferrer');
        }}
      />
      {showProfile && isMobileSurface() && (
        <NavItem
          active={isProfileActive}
          icon={BotPromptIcon}
          title={t('tab.profile')}
          onClick={onOpenProfile}
        />
      )}
      {showSelfLearningEntry && (
        <NavItem
          active={isSelfLearningActive}
          icon={DnaIcon}
          title={tSelfLearning('title')}
          onClick={() => {
            switchTopic(null, { skipRefreshMessage: true });
            router.push(urlJoin('/agent', agentId!, 'self-evolving'));
          }}
        />
      )}
    </Flexbox>
  );
};

export default Nav;
