import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

const homeRemoteUrl =
  process.env.VITE_HOME_REMOTE_URL ?? 'http://localhost:5001/assets/remoteEntry.js'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'topbrains_shell',
      remotes: {
        topbrains_home: homeRemoteUrl,
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
  },
})
