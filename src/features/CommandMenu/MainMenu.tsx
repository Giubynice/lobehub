import { Command } from 'cmdk';
import { Bot, MessageSquarePlusIcon, Monitor } from 'lucide-react';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import { getNavigableRoutes, getRouteById } from '@/config/routes';
import { useHomeDashboardFeature } from '@/features/Dashboard/hooks/useDashboardFeature';
import { usePermission } from '@/hooks/usePermission';
import { useChatStore } from '@/store/chat';
import { topicSelectors } from '@/store/chat/selectors';

import { useCommandMenuContext } from './CommandMenuContext';
import { CommandItem } from './components';
import ContextCommands from './ContextCommands';
import { useCommandMenu } from './useCommandMenu';

const HIDDEN_NAV_ROUTE_IDS = new Set([
  'community',
  'image',
  'memory',
  'page',
  'resource',
  'tasks',
]);

const MainMenu = memo(() => {
  const { pathname, menuContext, setPages, pages } = useCommandMenuContext();
  const { t } = useTranslation('common');
  const { allowed: canCreate } = usePermission('create_content');
  const { enabled: dashboardEnabled } = useHomeDashboardFeature();
  const isNewTopicSendInFlight = useChatStore(topicSelectors.isNewTopicSendInFlight);

  const {
    handleCreateSession,
    handleCreateTopic,
    handleNavigate,
    handleCreateAgentTeam,
  } = useCommandMenu();

  return (
    <>
      <ContextCommands />

      <Command.Group>
        <CommandItem
          disabled={!canCreate}
          icon={<Bot />}
          unpinned={menuContext === 'agent' || menuContext === 'page'}
          value="create new agent assistant"
          onSelect={handleCreateSession}
        >
          {t('cmdk.newAgent')}
        </CommandItem>

        <CommandItem
          disabled={!canCreate}
          icon={<Bot />}
          unpinned={menuContext === 'agent' || menuContext === 'page'}
          value="create new agent team"
          onSelect={handleCreateAgentTeam}
        >
          {t('cmdk.newAgentTeam')}
        </CommandItem>

        {menuContext === 'agent' && (
          <CommandItem
            disabled={!canCreate || isNewTopicSendInFlight}
            icon={<MessageSquarePlusIcon />}
            unpinned={menuContext !== 'agent'}
            value="create new topic"
            onSelect={handleCreateTopic}
          >
            {t('cmdk.newTopic')}
          </CommandItem>
        )}

        {menuContext !== 'settings' &&
          (() => {
            const settingsRoute = getRouteById('settings');
            const SettingsIcon = settingsRoute?.icon;
            const keywords = settingsRoute?.keywordsKey
              ? t(settingsRoute.keywordsKey as any).split(' ')
              : settingsRoute?.keywords;
            return (
              <CommandItem
                icon={SettingsIcon && <SettingsIcon />}
                keywords={keywords}
                value="settings"
                onSelect={() => handleNavigate(settingsRoute?.path || '/settings')}
              >
                {t('cmdk.settings')}
              </CommandItem>
            );
          })()}

        <CommandItem
          icon={<Monitor />}
          value="theme"
          onSelect={() => setPages([...pages, 'theme'])}
        >
          {t('cmdk.theme')}
        </CommandItem>
      </Command.Group>

      <Command.Group heading={t('cmdk.navigate')}>
        {getNavigableRoutes()
          .filter((route) => !HIDDEN_NAV_ROUTE_IDS.has(route.id))
          .filter((route) => route.id !== 'dashboard' || dashboardEnabled)
          .map((route) => {
            const RouteIcon = route.icon;
            const keywords = route.keywordsKey
              ? t(route.keywordsKey as any).split(' ')
              : route.keywords;
            return (
              !pathname?.startsWith(route.pathPrefix) && (
                <CommandItem
                  icon={<RouteIcon />}
                  key={route.id}
                  keywords={keywords}
                  value={route.id}
                  onSelect={() => handleNavigate(route.path)}
                >
                  {t(route.cmdkKey as any)}
                </CommandItem>
              )
            );
          })}
      </Command.Group>
    </>
  );
});

MainMenu.displayName = 'MainMenu';

export default MainMenu;
