import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const isInlinePreview = process.env.INLINE_PREVIEW === '1';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: isInlinePreview
        ? {
            inlineDynamicImports: true,
          }
        : {
            manualChunks(id) {
              if (id.includes('node_modules/@supabase/')) {
                return 'supabase-vendor';
              }
              if (id.includes('node_modules/leaflet/')) {
                return 'map-vendor';
              }
              if (id.includes('node_modules/lucide-react/')) {
                return 'icons-vendor';
              }
              if (
                id.includes('node_modules/react/') ||
                id.includes('node_modules/react-dom/') ||
                id.includes('node_modules/scheduler/')
              ) {
                return 'react-vendor';
              }
              if (id.includes('/src/components/promo/')) {
                return 'promo-views';
              }
            },
          },
    },
  },
});
