/*
 * Runs before `npm run dev`. If the prototype has been pushed to since the
 * slides' screens were shot (public/assets/connect/source.json), it reshoots
 * them with tools/connect.mjs, so the deck follows the team's latest push.
 * Offline, or with PROTOTYPE_CHECK=0, it leaves the screens alone.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

if (process.env.PROTOTYPE_CHECK === '0') process.exit(0)

const source = JSON.parse(readFileSync(new URL('../public/assets/connect/source.json', import.meta.url), 'utf8'))
let latest
try {
  latest = execFileSync('git', ['ls-remote', source.repo, source.ref], { timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .split(/\s/)[0]
} catch {
  console.log('Prototype check skipped (offline). The slides show', source.summary)
  process.exit(0)
}

if (!latest || latest === source.commit) {
  console.log('Prototype screens are up to date:', source.summary)
  process.exit(0)
}

console.log(`\nThe prototype has a new push on ${source.ref}. Reshooting its screens (about a minute)…\n`)
try {
  execFileSync(process.execPath, [new URL('./connect.mjs', import.meta.url).pathname], { stdio: 'inherit', env: { ...process.env, PROTOTYPE_REF: source.ref } })
  console.log('\nNew screens are in public/assets/connect/. Look them over, then commit them.\n')
} catch {
  console.log('\nReshooting failed; the deck keeps the last screens. Run `npm run connect` to see why.\n')
}
