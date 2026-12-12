class RealtimeBus {
    listeners = new Set();
    subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }
    emit(msg) {
        this.listeners.forEach((l) => l(msg));
    }
    clearListeners() {
        this.listeners.clear();
    }
}
export const bus = new RealtimeBus();
