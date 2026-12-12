import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface ChainStep {
  from: string;
  to: string;
  mechanism: string;
}

interface CausalChainProps {
  steps: ChainStep[];
  className?: string;
}

/**
 * CausalChain — renders a vertical causal flow from the pre-built
 * propagation steps in a Reasoning section. Each node is a pill and
 * connector lines carry the mechanism text.
 */
export function CausalChain({ steps, className }: CausalChainProps) {
  if (!steps.length) return null;

  const nodes = [steps[0].from, ...steps.map((s) => s.to)];

  return (
    <div className={cn('flex flex-col', className)}>
      {nodes.map((node, idx) => {
        const connector = idx > 0 ? steps[idx - 1] : null;
        const isFirst = idx === 0;
        const isLast  = idx === nodes.length - 1;

        return (
          <div key={idx}>
            {/* Vertical connector + mechanism text */}
            {connector && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 + idx * 0.1, duration: 0.3 }}
                className="flex gap-3 py-1 pl-[11px]"
              >
                <div className="w-px self-stretch bg-accent-intel/25 shrink-0" />
                <span className="text-[10px] text-ink-disabled italic leading-relaxed">
                  {connector.mechanism}
                </span>
              </motion.div>
            )}

            {/* Chain node */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + idx * 0.1, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'flex items-center gap-2.5 px-2.5 py-1.5 rounded-sm border text-[12px] font-medium',
                isFirst
                  ? 'bg-sev-elevated/8 border-sev-elevated/25 text-ink-primary'
                  : isLast
                  ? 'bg-accent-strategic/6 border-accent-strategic/20 text-ink-secondary'
                  : 'bg-surface-2 border-hairline text-ink-secondary',
              )}
            >
              <div
                className={cn(
                  'w-2 h-2 rounded-full shrink-0',
                  isFirst ? 'bg-sev-elevated' : isLast ? 'bg-accent-strategic' : 'bg-accent-intel',
                )}
              />
              <span className="flex-1">{node}</span>
              {isFirst && (
                <span className="text-[9px] uppercase tracking-widest text-sev-elevated font-semibold shrink-0">
                  Trigger
                </span>
              )}
              {isLast && (
                <span className="text-[9px] uppercase tracking-widest text-accent-strategic shrink-0">
                  Terminal
                </span>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
