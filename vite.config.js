import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 5173,
        open: true,
        proxy: { '/api': 'http://localhost:8787' },
    },
    preview: {
        proxy: { '/api': 'http://localhost:8787' },
    },
    build: {
        target: 'es2020',
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ['react', 'react-dom'],
                    flow: ['reactflow'],
                    charts: ['recharts'],
                    motion: ['framer-motion'],
                },
            },
        },
    },
});
