import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function doomsdayAssetProbe(): Plugin {
  const getManifest = (rootDir: string) => {
    const publicDir = path.resolve(rootDir, 'public')
    return {
      audio: fs.existsSync(path.join(publicDir, 'audio', 'doomsday-theme.mp3')),
      logo: fs.existsSync(path.join(publicDir, 'assets', 'logo-ss.png')),
      wallpaper: fs.existsSync(path.join(publicDir, 'assets', 'ironman-doom-bg.jpg')),
    }
  }

  let root = process.cwd()

  return {
    name: 'doomsday-asset-probe',
    configResolved(config) {
      root = config.root
    },
    configureServer(server) {
      server.middlewares.use('/doomsday-manifest.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'no-cache')
        res.end(JSON.stringify(getManifest(root)))
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'doomsday-manifest.json',
        source: JSON.stringify(getManifest(root)),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), doomsdayAssetProbe()],
})
