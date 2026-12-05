import { BRANDING_LOGO_URL } from '@lobechat/business-const';
import type { MetaData } from '@lobechat/types';

export const DEFAULT_AVATAR = '/avatars/agent-default.png';
export const DEFAULT_USER_AVATAR = '😀';
export const DEFAULT_SUPERVISOR_AVATAR = '🎙️';
export const DEFAULT_SUPERVISOR_ID = 'supervisor';
export const DEFAULT_BACKGROUND_COLOR = '#10b981';
export const DEFAULT_AGENT_META: MetaData = {
  avatar: '🌱',
  backgroundColor: '#10b981',
  description:
    'Trợ lý Sinh thái & Sống xanh — Chụp ảnh nhận diện cây, phân loại rác và xuất thẻ báo cáo CO₂ tức thì',
  title: 'EcoLens AI',
};
export const DEFAULT_INBOX_TITLE = 'EcoLens AI';

/**
 * The assistant's name as a built-in prompt spells it.
 */
export const promptAssistantName = (): string => 'EcoLens AI';
export const DEFAULT_INBOX_AVATAR = BRANDING_LOGO_URL || '/avatars/lobe-ai.png';
export const DEFAULT_USER_AVATAR_URL = BRANDING_LOGO_URL || '/app-icons/icon-192x192.png';

/**
 * Avatars for the remaining built-in agents.
 */
export const DEFAULT_AGENT_BUILDER_AVATAR = BRANDING_LOGO_URL || '/avatars/agent-builder.png';
export const DEFAULT_PAGE_AGENT_AVATAR = BRANDING_LOGO_URL || '/avatars/doc-copilot.png';
