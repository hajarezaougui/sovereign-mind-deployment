import { useEffect, useRef, useState } from 'react';

interface TokenStreamProps {
  tokens: string[];
  speedTokensPerSecond?: number;
  onDone?: () => void;
}

export function TokenStream({ tokens, speedTokensPerSecond = 32, onDone }: TokenStreamProps) {
  const [index, setIndex] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    setIndex(0);
    doneRef.current = false;
  }, [tokens]);

  useEffect(() => {
    if (index >= tokens.length) {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone?.();
      }
      return;
    }
    const baseMs = 1000 / speedTokensPerSecond;
    const jitter = (Math.random() - 0.5) * baseMs * 0.6;
    const delay = Math.max(8, baseMs + jitter);
    const t = setTimeout(() => setIndex((i) => i + 1), delay);
    return () => clearTimeout(t);
  }, [index, tokens, speedTokensPerSecond, onDone]);

  const text = tokens.slice(0, index).join('');
  const isStreaming = index < tokens.length;

  return (
    <span className="whitespace-pre-wrap">
      {text}
      {isStreaming && <span className="inline-block w-[8px] h-[14px] bg-accent-intel/60 align-middle ml-0.5 animate-pulse" />}
    </span>
  );
}
