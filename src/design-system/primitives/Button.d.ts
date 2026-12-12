import { type ButtonHTMLAttributes } from 'react';
import { type VariantProps } from 'class-variance-authority';
declare const buttonStyles: (props?: ({
    variant?: "intel" | "primary" | "secondary" | "ghost" | null | undefined;
    size?: "lg" | "md" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonStyles> {
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
