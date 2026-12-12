import { getEntity } from '@/domain/propagation/graphTopology';
import { syntheticConfidence } from '@/domain/scoring/confidenceModel';
/**
 * Build a synthetic but plausible Reasoning object from an event + the
 * computed propagation. Used for events that don't ship a hand-written
 * reasoning (ambient generator, side-events, future user-injected events).
 *
 * Important: the text remains generic enough to be defensible but pulls
 * concrete entity names from the propagation so it never sounds canned.
 */
function tokenize(text) {
    return text.split(/(\s+)/).filter(Boolean);
}
export function generateReasoning(event, propagation) {
    const id = `rsn-${event.id}`;
    const impactedEntities = propagation.impactedEntityIds
        .map((id) => getEntity(id))
        .filter((e) => Boolean(e));
    const confidence = syntheticConfidence({
        severity: event.severity,
        sourcesCount: 1 + (event.aiHook ? 1 : 0),
        hopsTraversed: Math.min(4, propagation.steps.length),
    });
    const situation = `Material market signal detected at ${new Date(event.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    })}. ` +
        `Headline: "${event.headline}". Severity classified as ${event.severity}; ` +
        `${impactedEntities.length} entities of CDG Holding flagged for exposure review.`;
    const signals = [
        { text: event.summary, source: event.source, time: new Date(event.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) },
        ...(event.aiHook
            ? [
                {
                    text: event.aiHook,
                    source: 'AI synthesis',
                    time: 'live',
                },
            ]
            : []),
    ];
    const propagationDescr = impactedEntities.slice(0, 5).map((entity, i) => ({
        from: i === 0 ? event.category : impactedEntities[i - 1]?.shortName ?? event.category,
        to: entity.shortName,
        mechanism: inferMechanism(event, entity),
    }));
    // Impacts — derived from propagation weights
    const impacts = propagation.steps
        .filter((s) => s.toEntityId !== propagation.entryNodeId)
        .slice(0, 6)
        .map((step) => {
        const direction = event.severity === 'critical' || event.severity === 'elevated' ? -1 : Math.random() > 0.4 ? -1 : 1;
        const magnitude = step.weight * (event.severity === 'critical' ? 4.5 : event.severity === 'elevated' ? 3.2 : 1.4);
        return {
            entityId: step.toEntityId,
            kpi: 'ebitda',
            estimatedChangePct: Number((direction * magnitude).toFixed(1)),
            horizonDays: 7 + Math.round(step.weight * 18),
            confidence: Math.max(0.55, confidence - 0.05),
        };
    });
    const implication = `Net group exposure is ${event.severity === 'critical' ? 'materially adverse' : event.severity === 'elevated' ? 'asymmetric — mostly downside' : 'limited but worth monitoring'}. ` +
        `Priority levers: hedge coverage on directly-exposed subsidiaries, tactical repositioning of treasury, and ${impactedEntities[0]?.shortName ?? 'directly-named'} operational planning.`;
    const moves = [
        {
            title: `Hedge coverage review across ${event.sector ?? 'affected'} subsidiaries`,
            rationale: 'Bring rolling hedge ratios in line with the updated exposure baseline.',
            impactScore: 65 + Math.round(confidence * 15),
            feasibility: 80,
            reversibility: 'easy',
        },
        {
            title: 'Tactical treasury repositioning on impacted currency lines',
            rationale: 'Re-balance short-term deposits and intra-group FX positions.',
            impactScore: 45,
            feasibility: 85,
            reversibility: 'easy',
        },
    ];
    const uncertainties = [
        'Market reaction may already partially price in the news — magnitude of follow-through TBD.',
        'Cross-asset correlations under regime change may differ from historical baseline.',
    ];
    const reasoning = {
        id,
        eventId: event.id,
        generatedAt: new Date().toISOString(),
        confidence,
        sections: {
            situation,
            signals,
            propagation: propagationDescr,
            impacts,
            implication,
            moves,
            uncertainties,
        },
        tokenStream: [],
    };
    reasoning.tokenStream = tokenize([
        situation,
        ...signals.map((s) => `• ${s.text} — ${s.source} ${s.time}`),
        implication,
    ].join('\n\n'));
    return reasoning;
}
function inferMechanism(event, entity) {
    if (event.category === 'ENERGY' && (entity.sector === 'transport-logistics' || entity.sector === 'industrial')) {
        return 'Input cost pass-through';
    }
    if (event.category === 'FX')
        return 'Translation + import-bill drag';
    if (event.category === 'COMMODITIES')
        return 'Margin compression / pricing power shift';
    if (event.category === 'GEOPOLITICS')
        return 'Operational continuity + counterparty risk';
    if (event.category === 'REGULATORY')
        return 'Compliance cost + revenue gating';
    return 'Cross-exposure effect';
}
