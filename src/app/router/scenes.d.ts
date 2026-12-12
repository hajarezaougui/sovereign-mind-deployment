import type { LucideIcon } from 'lucide-react';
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
export declare const sceneRegistry: SceneMeta[];
