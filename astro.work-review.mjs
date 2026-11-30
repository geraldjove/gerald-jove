// Separate output for local visual review; the media manifest is the same as production.
import { mergeConfig } from 'astro/config'
import base from './astro.config.mjs'

if (process.env.VERCEL) throw new Error('Use the standard config for deployment.')
export default mergeConfig(base, {
  outDir: './.scratch/work-review-site/',
  cacheDir: './.scratch/work-review-cache/',
})
