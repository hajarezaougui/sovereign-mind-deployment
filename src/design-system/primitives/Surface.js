import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
export const Surface = forwardRef(({ elevation = 'card', className, ...props }, ref) => {
    return (_jsx("div", { ref: ref, className: cn('rounded-md', elevation === 'flat' && 'bg-surface-2', elevation === 'card' &&
            'bg-surface border border-hairline shadow-card', elevation === 'glass' && 'glass rounded-lg', className), ...props }));
});
Surface.displayName = 'Surface';
