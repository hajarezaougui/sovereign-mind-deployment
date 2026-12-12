import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  Download,
  ExternalLink,
  Scale,
} from 'lucide-react';
import { useStore } from '@/state/store';
import { Chip } from '@/design-system/primitives/Chip';
import { Button } from '@/design-system/primitives/Button';
import { TokenStream } from './TokenStream';
import { CausalChain } from './CausalChain';
import { entitiesById } from '@/mock/entities';
import { formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';

// ─── Sub-components ──────────────────────────────────────────────────────────

function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-surface-2 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value * 100}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-accent-intel rounded-full"
        />
      </div>
      <span className="text-[11px] font-mono text-ink-secondary tabular-nums">
        {Math.round(value * 100)}%
      </span>
    </div>
  );
}

function SectionTitle({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-2 mb-2">
      <span className="text-[10px] font-mono text-ink-tertiary tabular-nums">{index}</span>
      <h3 className="text-[11.5px] font-semibold text-ink-primary uppercase tracking-wider">
        {children}
      </h3>
      <div className="flex-1 h-px bg-hairline" />
    </div>
  );
}

function ScoreBar({ label, value, tone }: { label: string; value: number; tone: 'positive' | 'intel' }) {
  const color = tone === 'positive' ? 'bg-accent-positive' : 'bg-accent-intel';
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] uppercase tracking-wider text-ink-tertiary">{label}</span>
      <div className="w-14 h-1 bg-surface-2 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn('h-full rounded-full', color)}
        />
      </div>
      <span className="text-[10.5px] font-mono text-ink-secondary tabular-nums">{value}</span>
    </div>
  );
}

function tokenizeText(text: string): string[] {
  return text.split(/(\s+)/).filter(Boolean);
}

// ─── Generation spinner ───────────────────────────────────────────────────────

function GeneratingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex flex-col items-center justify-center gap-5 px-6"
    >
      {/* Rotating ring with brain */}
      <div className="relative w-16 h-16">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-accent-intel/15 border-t-accent-intel"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full bg-accent-intel/8 flex items-center justify-center">
          <Brain size={16} className="text-accent-intel" />
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <div className="text-[13.5px] font-semibold text-ink-primary mb-1.5">
          Generating strategic analysis
        </div>
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <span className="text-[11px] text-ink-tertiary">Processing signal</span>
          <span className="flex gap-[3px]">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.6, 1, 0.6] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.22 }}
                className="w-1 h-1 bg-accent-intel rounded-full inline-block"
              />
            ))}
          </span>
        </div>
        <div className="text-[10px] text-ink-disabled uppercase tracking-widest">
          Simulated reasoning
        </div>
      </div>

      {/* Filling progress bar */}
      <div className="w-44 h-0.5 bg-surface-2 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-accent-intel rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.62, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}

// ─── Idle state ──────────────────────────────────────────────────────────────

function IdleState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="w-12 h-12 rounded-full bg-surface-2 flex items-center justify-center mb-3">
        <Brain size={20} className="text-ink-tertiary" />
      </div>
      <p className="text-[13px] text-ink-secondary leading-relaxed max-w-[220px]">
        The reasoning surface is idle.
      </p>
      <p className="text-[11.5px] text-ink-tertiary leading-relaxed max-w-[240px] mt-1.5">
        When a material event is detected, structured analysis will appear here.
      </p>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ReasoningPanel() {
  const activeId     = useStore((s) => s.activeReasoningId);
  const reasoning    = useStore((s) => s.reasonings.find((r) => r.id === activeId) || s.reasonings[0]);
  const selectedEntityId = useStore((s) => s.selectedEntityId);

  const [generating, setGenerating] = useState(false);
  const prevId = useRef<string | null>(null);
  const reasoningId = reasoning?.id ?? null;

  useEffect(() => {
    if (!reasoningId || reasoningId === prevId.current) return;
    prevId.current = reasoningId;
    setGenerating(true);
    const t = setTimeout(() => setGenerating(false), 660);
    return () => clearTimeout(t);
  }, [reasoningId]);

  // Interactive entity focus
  const selectedEntity  = selectedEntityId ? (entitiesById[selectedEntityId] ?? null) : null;
  const focusedImpact   = selectedEntity && reasoning
    ? reasoning.sections.impacts.find((imp) => imp.entityId === selectedEntityId) ?? null
    : null;

  return (
    <div className="h-full flex flex-col">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="px-4 py-3 border-b border-hairline bg-surface flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-sm bg-accent-intel/10 flex items-center justify-center">
            <Brain size={13} className="text-accent-intel" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[12.5px] font-semibold text-ink-primary">Strategic Reasoning</span>
            <span className="text-[10px] text-ink-tertiary tracking-wider uppercase">
              Simulated reasoning
            </span>
          </div>
        </div>
        <Button size="sm" variant="ghost">
          <Download size={12} /> Export
        </Button>
      </div>

      {/* ── Content (state-driven) ────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {!reasoning ? (
          <IdleState key="idle" />
        ) : generating ? (
          <GeneratingSpinner key={`gen-${reasoning.id}`} />
        ) : (
          <motion.div
            key={`rsn-${reasoning.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto"
          >
            {/* ── Entity focus banner ───────────────────────────────────── */}
            {selectedEntity && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="px-4 pt-3"
              >
                <div className="flex items-center gap-2 px-2.5 py-1.5 bg-accent-intel/8 border border-accent-intel/20 rounded-sm mb-0">
                  <div className="w-1.5 h-1.5 bg-accent-intel rounded-full shrink-0" />
                  <span className="text-[11px] font-semibold text-ink-primary flex-1">
                    {selectedEntity.name}
                  </span>
                  {focusedImpact && (
                    <span
                      className={cn(
                        'text-[10.5px] font-mono tabular-nums font-semibold shrink-0',
                        focusedImpact.estimatedChangePct < 0 ? 'text-accent-critical' : 'text-accent-positive',
                      )}
                    >
                      {formatPercent(focusedImpact.estimatedChangePct)} EBITDA · {focusedImpact.horizonDays}d
                    </span>
                  )}
                  {!focusedImpact && (
                    <span className="text-[10px] text-ink-tertiary shrink-0">No direct exposure</span>
                  )}
                </div>
              </motion.div>
            )}

            <div className="px-4 py-4 space-y-5 max-w-[560px]">

              {/* Confidence */}
              <div className="flex items-center justify-between p-2.5 bg-surface-2 rounded-sm border border-hairline">
                <span className="text-label text-ink-tertiary">Model confidence</span>
                <ConfidenceBar value={reasoning.confidence} />
              </div>

              {/* 01 SITUATION */}
              <section>
                <SectionTitle index="01">Situation</SectionTitle>
                <div className="text-[13.5px] text-ink-primary leading-[1.65]">
                  <TokenStream tokens={tokenizeText(reasoning.sections.situation)} />
                </div>
              </section>

              {/* 02 OBSERVED SIGNALS */}
              <section>
                <SectionTitle index="02">Observed Signals</SectionTitle>
                <ul className="space-y-1.5">
                  {reasoning.sections.signals.map((sig, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.3 }}
                      className="text-[12.5px] text-ink-secondary leading-relaxed pl-3 relative"
                    >
                      <span className="absolute left-0 top-2 w-1 h-1 bg-ink-tertiary rounded-full" />
                      {sig.text}
                      <span className="text-accent-intel font-medium ml-1.5 cursor-pointer hover:underline">
                        [{sig.source} · {sig.time}]
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              {/* 03 CAUSAL CHAIN */}
              <section>
                <SectionTitle index="03">Causal Pathway</SectionTitle>
                <CausalChain steps={reasoning.sections.propagation} />
              </section>

              {/* 04 QUANTIFIED IMPACT */}
              <section>
                <SectionTitle index="04">Quantified Impact</SectionTitle>
                <div className="border border-hairline rounded-sm overflow-hidden">
                  <table className="w-full text-[12px]">
                    <thead className="bg-surface-2">
                      <tr className="text-left text-[10px] uppercase tracking-wider text-ink-tertiary">
                        <th className="px-2.5 py-1.5 font-medium">Entity</th>
                        <th className="px-2.5 py-1.5 font-medium">KPI</th>
                        <th className="px-2.5 py-1.5 font-medium text-right">∆ Est.</th>
                        <th className="px-2.5 py-1.5 font-medium text-right">Horizon</th>
                        <th className="px-2.5 py-1.5 font-medium text-right">Conf.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reasoning.sections.impacts.map((imp, i) => {
                        const entity   = entitiesById[imp.entityId];
                        const negative = imp.estimatedChangePct < 0;
                        const focused  = selectedEntityId === imp.entityId;
                        return (
                          <motion.tr
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.45 + i * 0.05 }}
                            className={cn(
                              'border-t border-hairline transition-colors',
                              focused && 'bg-accent-intel/8',
                            )}
                          >
                            <td className="px-2.5 py-1.5 font-medium text-ink-primary">
                              {entity?.shortName ?? imp.entityId}
                              {focused && (
                                <span className="ml-1.5 text-[9px] text-accent-intel uppercase tracking-wider">
                                  ← selected
                                </span>
                              )}
                            </td>
                            <td className="px-2.5 py-1.5 text-ink-secondary uppercase text-[10.5px] tracking-wide">
                              {imp.kpi}
                            </td>
                            <td
                              className={cn(
                                'px-2.5 py-1.5 text-right font-mono tabular-nums font-semibold',
                                negative ? 'text-accent-critical' : 'text-accent-positive',
                              )}
                            >
                              {formatPercent(imp.estimatedChangePct)}
                            </td>
                            <td className="px-2.5 py-1.5 text-right text-ink-secondary font-mono tabular-nums">
                              {imp.horizonDays}d
                            </td>
                            <td className="px-2.5 py-1.5 text-right text-ink-secondary font-mono tabular-nums">
                              {Math.round(imp.confidence * 100)}%
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 05 STRATEGIC IMPLICATION */}
              <section>
                <SectionTitle index="05">Strategic Implication</SectionTitle>
                <div className="text-[13px] text-ink-primary leading-[1.7] bg-surface-2/60 border-l-2 border-accent-strategic pl-3 pr-2 py-2 rounded-r-sm">
                  {reasoning.sections.implication}
                </div>
              </section>

              {/* 06 RECOMMENDED MOVES */}
              <section>
                <SectionTitle index="06">Recommended Moves</SectionTitle>
                <div className="space-y-2">
                  {reasoning.sections.moves.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.65 + i * 0.08 }}
                      className="border border-hairline rounded-sm p-3 bg-surface hover:border-accent-intel/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-2">
                        <Scale size={12} className="text-accent-strategic mt-0.5 shrink-0" />
                        <div className="flex-1">
                          <div className="text-[13px] font-medium text-ink-primary leading-snug mb-1">
                            {m.title}
                          </div>
                          <div className="text-[11.5px] text-ink-secondary leading-relaxed mb-2">
                            {m.rationale}
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <ScoreBar label="Impact"      value={m.impactScore}  tone="positive" />
                            <ScoreBar label="Feasibility" value={m.feasibility}  tone="intel"    />
                            <Chip
                              tone={m.reversibility === 'easy' ? 'positive' : m.reversibility === 'hard' ? 'strategic' : 'critical'}
                              size="sm"
                            >
                              {m.reversibility}
                            </Chip>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* 07 UNCERTAINTIES */}
              <section>
                <div className="flex items-center gap-1.5 mb-2">
                  <AlertTriangle size={11} className="text-sev-watch" />
                  <span className="text-label text-ink-tertiary">Uncertainties & Watchpoints</span>
                </div>
                <ul className="space-y-1.5">
                  {reasoning.sections.uncertainties.map((u, i) => (
                    <li key={i} className="text-[11.5px] text-ink-secondary leading-relaxed pl-3 relative">
                      <span className="absolute left-0 top-1.5 w-1 h-1 bg-sev-watch rounded-full" />
                      {u}
                    </li>
                  ))}
                </ul>
              </section>

              {/* CTA */}
              <div className="pt-3 pb-2 border-t border-hairline flex items-center gap-2">
                <Button size="sm" variant="intel" className="flex-1">
                  <ExternalLink size={12} /> Open in Reasoning Studio
                </Button>
                <Button size="sm" variant="secondary">
                  Challenge
                </Button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
