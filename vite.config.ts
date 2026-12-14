import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import browserslist from 'browserslist';
import {browserslistToTargets} from 'lightningcss';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

// Cibles volontairement plus anciennes (Chrome/WebView 87, Safari/iOS 14) :
// Lightning CSS génère alors des couleurs de secours compatibles pour
// oklch(), color-mix() et les dégradés interpolés en oklab.
const cssTargets = browserslistToTargets(
  browserslist('chrome >= 87, safari >= 14, ios_saf >= 14, firefox >= 78, edge >= 88')
);

export default defineConfig(() => {
  return {
    // Les assets sont servis depuis la racine sur Vercel, mais depuis un
    // sous-dossier sur GitHub Pages (ex. /BeTax/). VITE_BASE permet aux deux.
    base: process.env.VITE_BASE || '/',
    css: {
      transformer: 'lightningcss' as const,
      lightningcss: {
        targets: cssTargets,
      },
    },
    build: {
      cssMinify: 'lightningcss' as const,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
