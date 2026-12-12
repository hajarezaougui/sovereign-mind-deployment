import type { LucideIcon } from 'lucide-react';
import { Network, Brain, Scale, LayoutDashboard } from 'lucide-react';
import type { SceneId } from '@/state/slices/uiSlice';
import type { TranslationKey } from '@/i18n';

export interface SceneMeta {
  id: SceneId;
  /** i18n key for the sidebar label */
  labelKey: TranslationKey;
  icon: LucideIcon;
  /** i18n key for the one-line description */
  descKey: TranslationKey;
}

export const sceneRegistry: SceneMeta[] = [
  {
    id: 'graph',
    labelKey: 'nav.globalView',
    icon: Network,
    descKey: 'nav.globalView.desc',
  },
  {
    id: 'dashboard',
    labelKey: 'nav.dashboard',
    icon: LayoutDashboard,
    descKey: 'nav.dashboard.desc',
  },
  {
    id: 'analysis',
    labelKey: 'nav.analysis',
    icon: Brain,
    descKey: 'nav.analysis.desc',
  },
  {
    id: 'regulatory',
    labelKey: 'nav.regulatory',
    icon: Scale,
    descKey: 'nav.regulatory.desc',
  },
];
