import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Dynamically set base for GitHub Pages when building in CI
const repo = process.env.GITHUB_REPOSITORY?.split('/')?.[1];
const isCI = process.env.GITHUB_ACTIONS === 'true';
const base = isCI && repo ? `/${repo}/` : '/';
export default defineConfig({
    base,
    plugins: [react()],
    server: {
        open: true,
        host: true,
        port: 5173,
    },
});
