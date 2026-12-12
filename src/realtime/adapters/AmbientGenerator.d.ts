export interface AmbientController {
    start: () => void;
    stop: () => void;
    isRunning: () => boolean;
}
export declare function createAmbientGenerator(): AmbientController;
