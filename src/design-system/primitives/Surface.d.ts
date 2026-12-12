import { type HTMLAttributes } from 'react';
type Elevation = 'flat' | 'card' | 'glass';
interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
    elevation?: Elevation;
}
export declare const Surface: import("react").ForwardRefExoticComponent<SurfaceProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
