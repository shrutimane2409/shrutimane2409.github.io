import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// NOTE: set `base` to '/<your-repo-name>/' before deploying to GitHub Pages
// (project pages are served from https://<user>.github.io/<repo>/).
// Leave as '/' for a custom domain or a user/organization page (shrutimane2409.github.io).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
