import { Network, Brain, Scale, LayoutDashboard } from 'lucide-react';
export const sceneRegistry = [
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
