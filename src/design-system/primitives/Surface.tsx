import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Elevation = 'flat' | 'card' | 'glass';

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: Elevation;
}

export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(
  ({ elevation = 'card', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-md',
          elevation === 'flat' && 'bg-surface-2',
          elevation === 'card' &&
            'bg-surface border border-hairline shadow-card',
          elevation === 'glass' && 'glass rounded-lg',
          className,
        )}
        {...props}
      />
    );
  },
);
Surface.displayName = 'Surface';
