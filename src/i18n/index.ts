import { useMemo } from 'react';
import { useStore } from '@/state/store';

export type Lang = 'en' | 'fr';

// ─── Translation dictionary ───────────────────────────────────────────────
const T = {
  en: {
    // ── Navigation groups ──────────────────────────────────────────────
    'nav.group.command':       'Command',
    'nav.group.intelligence':  'Intelligence',
    'nav.group.analysis':      'Analysis',

    // ── Scene labels ───────────────────────────────────────────────────
    'nav.commandDeck':       'Command Deck',
    'nav.strategicGraph':    'Strategic Graph',
    'nav.eventTheater':      'Event Theater',
    'nav.intelligenceFeed':  'Intelligence Feed',
    'nav.reasoningStudio':   'Reasoning Studio',
    'nav.exposureAtlas':     'Exposure Atlas',
    'nav.timeline':          'Event Timeline',

    // ── MVP 2-view navigation ──────────────────────────────────────────
    'nav.globalView':        'Global View',
    'nav.globalView.desc':   'Live corporate dependency graph',
    'nav.dashboard':         'Executive Dashboard',
    'nav.dashboard.desc':    'KPIs, AI reasoning & recommendations',
    'nav.analysis':          'Investment Analysis',
    'nav.analysis.desc':     'Reasoning & strategic recommendations',
    'nav.regulatory':        'Regulatory Watch',
    'nav.regulatory.desc':   'Moroccan laws & regulatory impact',

    // ── Graph control panel ────────────────────────────────────────────
    'graph.triggers':        'Scenario Triggers',
    'graph.triggersSub':     'Simulate a strategic shock',
    'graph.running':         'Running',
    'graph.replay':          'Replay',

    // ── Analysis view ──────────────────────────────────────────────────
    'analysis.title':        'AI Analysis & Recommendations',
    'analysis.subtitle':     'Strategic reasoning · executive moves',
    'analysis.recentEvents': 'Recent Events',
    'analysis.noEvents':     'No events yet — trigger a scenario from the Global View.',

    // ── Top bar ────────────────────────────────────────────────────────
    'topbar.subtitle':    'Strategic Intelligence Platform',
    'topbar.search':      'Search anything…',
    'topbar.scenarios':   'Scenarios',
    'topbar.runDemo':     'Run demo',
    'topbar.stop':        'Stop',
    'topbar.aiOnline':    'AI Online',
    'topbar.simBadge':    'Simulated data',
    'topbar.simHint':     'All entities, events, sources and figures in this demo are fictional and generated locally.',
    'common.unavailable': 'Not available in this demo',
    'common.simulated':   'simulated',
    'sidebar.engine':     'Simulation engine',
    'sidebar.engineLocal':'Local',
    'topbar.openAlerts':  'Open analysis',

    // ── Sidebar ────────────────────────────────────────────────────────
    'sidebar.health':       'Strategic Health',
    'sidebar.entities':     'Entities',
    'sidebar.events':       'Events',
    'sidebar.watchlists':   'Watchlists',
    'sidebar.scenarios':    'Scenarios',
    'sidebar.systemStatus': 'System Status',
    'sidebar.aiEngine':     'AI Engine',
    'sidebar.realtimeBus':  'Realtime bus',
    'sidebar.latency':      'Latency',
    'sidebar.settings':     'Settings',
    'sidebar.active':       'Active',
    'sidebar.ambient':      'Ambient',
    'sidebar.scenario':     'Scenario',

    // ── KPI strip ──────────────────────────────────────────────────────
    'kpi.executiveKpis':    'Executive KPIs',
    'kpi.liveAnalysis':     'Live Analysis',
    'kpi.exposureIndex':    'Strategic Exposure Index',
    'kpi.threats':          'Active Threats',
    'kpi.opportunities':    'Opportunities Detected',
    'kpi.aiConfidence':     'AI Confidence',

    // ── System vitals bar ──────────────────────────────────────────────
    'vitals.signals':       'SIGNALS',
    'vitals.subsidiaries':  'SUBSIDIARIES',
    'vitals.activeEvents':  'ACTIVE EVENTS',
    'vitals.aiConfidence':  'AI CONFIDENCE',
    'vitals.systemOnline':  'SYSTEM ONLINE',
    'vitals.scenarioLive':  'Scenario Live',

    // ── Scene headers ──────────────────────────────────────────────────
    'scene.commandDeck.title':      'Command Deck',
    'scene.commandDeck.subtitle':   'Executive overview · CDG Holding',
    'scene.strategicGraph.title':   'Strategic Graph',
    'scene.strategicGraph.subtitle':'Corporate dependency network · live propagation',
    'scene.eventTheater.title':     'Event Theater',
    'scene.eventTheater.subtitle':  'Scenario simulation · event replay',
    'scene.intelligenceFeed.title': 'Intelligence Feed',
    'scene.intelligenceFeed.subtitle': 'Global real-time signal monitoring',
    'scene.reasoningStudio.title':  'Reasoning Studio',
    'scene.reasoningStudio.subtitle': 'Strategic analysis · simulated reasoning',
    'scene.exposureAtlas.title':    'Exposure Atlas',
    'scene.exposureAtlas.subtitle': 'Risk concentration mapping · sector exposure',
    'scene.timeline.title':         'Event Timeline',
    'scene.timeline.subtitle':      'Chronological intelligence narrative',

    // ── Feed ───────────────────────────────────────────────────────────
    'feed.title':       'Live Intelligence Feed',
    'feed.streaming':   'Streaming',
    'feed.filters':     'Filters',
    'feed.awaiting':    'Awaiting market signals…',
    'feed.allEvents':   'All events',
    'feed.elevated':    'elevated',
    'feed.critical':    'critical',

    // ── Reasoning ──────────────────────────────────────────────────────
    'reasoning.title':      'Strategic Reasoning',
    'reasoning.subtitle':   'Simulated reasoning',
    'reasoning.export':     'Export',
    'reasoning.generating': 'Generating strategic analysis',
    'reasoning.processing': 'Processing signal',
    'reasoning.idle':       'The reasoning surface is idle.',
    'reasoning.idleSub':    'When a material event is detected, structured analysis will appear here.',
    'reasoning.confidence': 'Model confidence',
    'reasoning.situation':  'Situation',
    'reasoning.signals':    'Observed Signals',
    'reasoning.causal':     'Causal Pathway',
    'reasoning.impacts':    'Quantified Impact',
    'reasoning.implication':'Strategic Implication',
    'reasoning.moves':      'Recommended Moves',
    'reasoning.uncertainties': 'Uncertainties & Watchpoints',
    'reasoning.openStudio': 'Open in Reasoning Studio',
    'reasoning.challenge':  'Challenge',

    // ── Recommendations ────────────────────────────────────────────────
    'recos.title':      'Strategic Recommendations',
    'recos.pending':    'pending',
    'recos.accepted':   'accepted',
    'recos.aiGenerated':'Strategic AI generated',
    'recos.moves':      'executive move',
    'recos.movesPlural':'executive moves',
    'recos.justNow':    'just now',
    'recos.empty':      'No active recommendations.',
    'recos.emptySub':   'AI will surface moves as material events propagate.',
    'recos.impact':     'Impact',
    'recos.window':     'Window',
    'recos.accept':     'Accept',
    'recos.reject':     'Reject',
    'recos.noExposure': 'No direct exposure',

    // ── Command Center scene ───────────────────────────────────────────
    'cc.sectorHealth':      'Sector Health',
    'cc.recentSignals':     'Recent Signals',
    'cc.aiActivity':        'AI Activity',
    'cc.propagationActive': 'Propagation active',
    'cc.analysisComplete':  'Analysis complete',
    'cc.noActivity':        'No AI activity yet',
    'cc.noActivitySub':     'Run a scenario to see AI reasoning.',
    'cc.riskLevel':         'Risk level',
    'cc.entities':          'entities',
    'cc.viewGraph':         'View full graph',
    'cc.viewFeed':          'View feed',

    // ── Exposure Atlas ─────────────────────────────────────────────────
    'atlas.title':        'Risk Exposure Map',
    'atlas.sectorMatrix': 'Sector Risk Matrix',
    'atlas.entityGrid':   'Entity Exposure Grid',
    'atlas.riskScore':    'Risk Score',
    'atlas.exposure':     'Exposure',
    'atlas.baseline':     'Baseline',
    'atlas.impacted':     'Impacted',
    'atlas.noData':       'No exposure data · run a scenario',

    // ── Event Theater ──────────────────────────────────────────────────
    'theater.title':        'Scenario Library',
    'theater.subtitle':     'Deploy strategic intelligence scenarios',
    'theater.launch':       'Launch',
    'theater.running':      'Running',
    'theater.timeline':     'Scenario Timeline',
    'theater.noEvents':     'Launch a scenario to see the event narrative.',
    'theater.duration':     'Duration',
    'theater.entities':     'entities affected',

    // ── General ────────────────────────────────────────────────────────
    'general.vs24h':        'vs 24h',
    'general.justNow':      'just now',
    'general.live':         'LIVE',
    'general.soon':         'SOON',
  },

  fr: {
    // ── Navigation groups ──────────────────────────────────────────────
    'nav.group.command':       'Commande',
    'nav.group.intelligence':  'Renseignement',
    'nav.group.analysis':      'Analyse',

    // ── Scene labels ───────────────────────────────────────────────────
    'nav.commandDeck':       'Tableau de bord',
    'nav.strategicGraph':    'Graphe stratégique',
    'nav.eventTheater':      'Théâtre d\'événements',
    'nav.intelligenceFeed':  'Flux de veille',
    'nav.reasoningStudio':   'Studio de raisonnement',
    'nav.exposureAtlas':     'Atlas des risques',
    'nav.timeline':          'Chronologie',

    // ── MVP 2-view navigation ──────────────────────────────────────────
    'nav.globalView':        'Vue Globale',
    'nav.globalView.desc':   'Graphe de dépendances en direct',
    'nav.dashboard':         'Tableau de bord exécutif',
    'nav.dashboard.desc':    'KPI, raisonnement IA & recommandations',
    'nav.analysis':          "Analyse d'Investissement",
    'nav.analysis.desc':     'Raisonnement & recommandations',
    'nav.regulatory':        'Veille Réglementaire',
    'nav.regulatory.desc':   'Textes législatifs & impact réglementaire',

    // ── Graph control panel ────────────────────────────────────────────
    'graph.triggers':        'Déclencheurs',
    'graph.triggersSub':     'Simuler un choc stratégique',
    'graph.running':         'En cours',
    'graph.replay':          'Rejouer',

    // ── Analysis view ──────────────────────────────────────────────────
    'analysis.title':        'Analyse IA & Recommandations',
    'analysis.subtitle':     'Raisonnement stratégique · décisions',
    'analysis.recentEvents': 'Événements récents',
    'analysis.noEvents':     'Aucun événement — lancez un scénario depuis la Vue Globale.',

    // ── Top bar ────────────────────────────────────────────────────────
    'topbar.subtitle':    'Plateforme d\'Intelligence Stratégique',
    'topbar.search':      'Rechercher…',
    'topbar.scenarios':   'Scénarios',
    'topbar.runDemo':     'Lancer démo',
    'topbar.stop':        'Arrêter',
    'topbar.aiOnline':    'IA en ligne',
    'topbar.simBadge':    'Données simulées',
    'topbar.simHint':     'Toutes les entités, événements, sources et chiffres de cette démo sont fictifs et générés localement.',
    'common.unavailable': 'Indisponible dans cette démo',
    'common.simulated':   'simulé',
    'sidebar.engine':     'Moteur de simulation',
    'sidebar.engineLocal':'Local',
    'topbar.openAlerts':  'Ouvrir l\'analyse',

    // ── Sidebar ────────────────────────────────────────────────────────
    'sidebar.health':       'Santé stratégique',
    'sidebar.entities':     'Entités',
    'sidebar.events':       'Événements',
    'sidebar.watchlists':   'Listes de surveillance',
    'sidebar.scenarios':    'Scénarios',
    'sidebar.systemStatus': 'État du système',
    'sidebar.aiEngine':     'Moteur IA',
    'sidebar.realtimeBus':  'Bus temps réel',
    'sidebar.latency':      'Latence',
    'sidebar.settings':     'Paramètres',
    'sidebar.active':       'Actif',
    'sidebar.ambient':      'Ambiant',
    'sidebar.scenario':     'Scénario',

    // ── KPI strip ──────────────────────────────────────────────────────
    'kpi.executiveKpis':    'KPIs Exécutifs',
    'kpi.liveAnalysis':     'Analyse en direct',
    'kpi.exposureIndex':    'Indice d\'exposition stratégique',
    'kpi.threats':          'Menaces actives',
    'kpi.opportunities':    'Opportunités détectées',
    'kpi.aiConfidence':     'Confiance IA',

    // ── System vitals bar ──────────────────────────────────────────────
    'vitals.signals':       'SIGNAUX',
    'vitals.subsidiaries':  'FILIALES',
    'vitals.activeEvents':  'ÉVÉNEMENTS',
    'vitals.aiConfidence':  'CONFIANCE IA',
    'vitals.systemOnline':  'SYSTÈME EN LIGNE',
    'vitals.scenarioLive':  'Scénario actif',

    // ── Scene headers ──────────────────────────────────────────────────
    'scene.commandDeck.title':      'Tableau de bord',
    'scene.commandDeck.subtitle':   'Vue exécutive · CDG Holding',
    'scene.strategicGraph.title':   'Graphe stratégique',
    'scene.strategicGraph.subtitle':'Réseau de dépendances · propagation en direct',
    'scene.eventTheater.title':     'Théâtre d\'événements',
    'scene.eventTheater.subtitle':  'Simulation de scénarios · rejouer les événements',
    'scene.intelligenceFeed.title': 'Flux de veille',
    'scene.intelligenceFeed.subtitle': 'Surveillance mondiale des signaux en temps réel',
    'scene.reasoningStudio.title':  'Studio de raisonnement',
    'scene.reasoningStudio.subtitle': 'Analyse stratégique · raisonnement simulé',
    'scene.exposureAtlas.title':    'Atlas des expositions',
    'scene.exposureAtlas.subtitle': 'Cartographie des concentrations de risques',
    'scene.timeline.title':         'Chronologie',
    'scene.timeline.subtitle':      'Narration chronologique du renseignement',

    // ── Feed ───────────────────────────────────────────────────────────
    'feed.title':       'Flux de veille en direct',
    'feed.streaming':   'En flux',
    'feed.filters':     'Filtres',
    'feed.awaiting':    'En attente de signaux…',
    'feed.allEvents':   'Tous les événements',
    'feed.elevated':    'élevé',
    'feed.critical':    'critique',

    // ── Reasoning ──────────────────────────────────────────────────────
    'reasoning.title':      'Raisonnement stratégique',
    'reasoning.subtitle':   'Raisonnement simulé',
    'reasoning.export':     'Exporter',
    'reasoning.generating': 'Génération de l\'analyse stratégique',
    'reasoning.processing': 'Traitement du signal',
    'reasoning.idle':       'La surface de raisonnement est inactive.',
    'reasoning.idleSub':    'Lorsqu\'un événement significatif est détecté, l\'analyse apparaîtra ici.',
    'reasoning.confidence': 'Confiance du modèle',
    'reasoning.situation':  'Situation',
    'reasoning.signals':    'Signaux observés',
    'reasoning.causal':     'Chaîne causale',
    'reasoning.impacts':    'Impact quantifié',
    'reasoning.implication':'Implication stratégique',
    'reasoning.moves':      'Actions recommandées',
    'reasoning.uncertainties': 'Incertitudes et points de surveillance',
    'reasoning.openStudio': 'Ouvrir dans le Studio',
    'reasoning.challenge':  'Challenger',

    // ── Recommendations ────────────────────────────────────────────────
    'recos.title':      'Recommandations stratégiques',
    'recos.pending':    'en attente',
    'recos.accepted':   'acceptées',
    'recos.aiGenerated':'L\'IA stratégique a généré',
    'recos.moves':      'décision exécutive',
    'recos.movesPlural':'décisions exécutives',
    'recos.justNow':    'à l\'instant',
    'recos.empty':      'Aucune recommandation active.',
    'recos.emptySub':   'L\'IA générera des actions dès la propagation des événements.',
    'recos.impact':     'Impact',
    'recos.window':     'Fenêtre',
    'recos.accept':     'Accepter',
    'recos.reject':     'Rejeter',
    'recos.noExposure': 'Aucune exposition directe',

    // ── Command Center scene ───────────────────────────────────────────
    'cc.sectorHealth':      'Santé sectorielle',
    'cc.recentSignals':     'Signaux récents',
    'cc.aiActivity':        'Activité IA',
    'cc.propagationActive': 'Propagation active',
    'cc.analysisComplete':  'Analyse terminée',
    'cc.noActivity':        'Aucune activité IA',
    'cc.noActivitySub':     'Lancez un scénario pour voir le raisonnement IA.',
    'cc.riskLevel':         'Niveau de risque',
    'cc.entities':          'entités',
    'cc.viewGraph':         'Voir le graphe complet',
    'cc.viewFeed':          'Voir le flux',

    // ── Exposure Atlas ─────────────────────────────────────────────────
    'atlas.title':        'Carte d\'exposition aux risques',
    'atlas.sectorMatrix': 'Matrice sectorielle des risques',
    'atlas.entityGrid':   'Grille d\'exposition des entités',
    'atlas.riskScore':    'Score de risque',
    'atlas.exposure':     'Exposition',
    'atlas.baseline':     'Référence',
    'atlas.impacted':     'Impacté',
    'atlas.noData':       'Aucune donnée · lancez un scénario',

    // ── Event Theater ──────────────────────────────────────────────────
    'theater.title':        'Bibliothèque de scénarios',
    'theater.subtitle':     'Déployer des scénarios d\'intelligence stratégique',
    'theater.launch':       'Lancer',
    'theater.running':      'En cours',
    'theater.timeline':     'Chronologie du scénario',
    'theater.noEvents':     'Lancez un scénario pour voir la narration.',
    'theater.duration':     'Durée',
    'theater.entities':     'entités affectées',

    // ── General ────────────────────────────────────────────────────────
    'general.vs24h':        'vs 24h',
    'general.justNow':      'à l\'instant',
    'general.live':         'EN DIRECT',
    'general.soon':         'BIENTÔT',
  },
} as const;

export type TranslationKey = keyof typeof T.en;

/**
 * useI18n — returns a typed translation function `t(key)` and the
 * current language code. Language is stored in the UI slice so every
 * component that calls `useI18n()` re-renders atomically on switch.
 */
export function useI18n() {
  const language = useStore((s) => s.language) as Lang;

  const t = useMemo(
    () =>
      (key: TranslationKey): string =>
        (T[language] as Record<string, string>)[key]
        ?? (T.en as Record<string, string>)[key]
        ?? key,
    [language],
  );

  return { t, language };
}
