import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({ input: 'resources/js/app.ts', refresh: true }),
        tailwindcss(),
        vue({ template: { transformAssetUrls: { base: null, includeAbsolute: false } } }),
        inertia({ ssr: { host: '127.0.0.1', port: 13714, cluster: false } }),
    ],
    server: { host: '127.0.0.1' },
});
