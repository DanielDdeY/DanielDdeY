import { defineConfig } from 'vitest/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// A user site lives at /, a project site at /<repository>/.
const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const base =
  repository && repository.toLowerCase() !== owner.toLowerCase() + '.github.io'
    ? '/' + repository + '/'
    : '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-url',
      transformIndexHtml(html) {
        return html.replaceAll('%PORTFOLIO_URL%', 'https://danielddey.github.io' + base)
      },
    },
  ],
  test: { environment: 'jsdom' },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // The shared dynamic import helper must not pull Motion onto the home page.
            { name: 'preload', test: /vite[/:]preload-helper/, priority: 20 },
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            {
              name: 'motion',
              test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/,
            },
          ],
        },
      },
    },
  },
})
