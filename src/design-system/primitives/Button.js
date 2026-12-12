import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/cn';
const buttonStyles = cva('inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 ease-smooth active:scale-[0.98] focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-50 disabled:pointer-events-none', {
    variants: {
        variant: {
            primary: 'bg-graphite-soft text-white hover:bg-ink-primary',
            secondary: 'bg-surface border border-hairline text-ink-primary hover:bg-surface-2',
            ghost: 'text-ink-secondary hover:bg-surface-2 hover:text-ink-primary',
            intel: 'bg-accent-intel text-white hover:brightness-105',
        },
        size: {
            sm: 'h-7 px-2.5 text-[12px] rounded-sm',
            md: 'h-9 px-3.5 text-[13px] rounded-sm',
            lg: 'h-11 px-5 text-[14px] rounded-md',
        },
    },
    defaultVariants: { variant: 'secondary', size: 'md' },
});
export const Button = forwardRef(({ className, variant, size, ...props }, ref) => (_jsx("button", { ref: ref, className: cn(buttonStyles({ variant, size }), className), ...props })));
Button.displayName = 'Button';
