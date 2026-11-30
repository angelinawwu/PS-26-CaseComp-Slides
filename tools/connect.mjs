/*
 * Pulls the latest Duos prototype from GitHub and photographs it for the slides.
 *
 * 1. Clones (or fetches) the prototype repo into .prototype/ and checks out the
 *    newest commit on PROTOTYPE_REF (design/design-check by default), so the
 *    slides follow whatever the team last pushed.
 * 2. Builds its Connect frontend and starts its server on a spare port. The
 *    server is what pairs a live Duos call, so this needs it running.
 * 3. Drives every feature in Chromium and saves the phone, cut out on a
 *    transparent background, to public/assets/connect/*.png. The live call is
 *    a real one: two browsers, fake microphones, matched by the server.
 * 4. Writes public/assets/connect/source.json with the commit it shot, which
 *    tools/prototype-check.mjs compares against GitHub on `npm run dev`.
 *
 *   npm run connect
 *   PROTOTYPE_REF=ansus-mvp npm run connect
 */
import { chromium } from 'playwright-core'
import { execFileSync, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const REPO = 'https://github.com/ansulee1216/Duolingo-PS-2026-CaseComp.git'
export const REF = process.env.PROTOTYPE_REF ?? 'design/design-check'
const DIR = fileURLToPath(new URL('../.prototype/', import.meta.url))
const OUT = fileURLToPath(new URL('../public/assets/connect/', import.meta.url))

const run = (cmd, args, cwd = DIR) => execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim()

// ---------------------------------------------------------------- 1. The newest push

if (!existsSync(join(DIR, '.git'))) run('git', ['clone', '--quiet', REPO, DIR], process.cwd())
run('git', ['fetch', '--quiet', 'origin', REF])
run('git', ['checkout', '--quiet', '--detach', 'FETCH_HEAD'])
const commit = run('git', ['log', '-1', '--format=%H%n%h %s (%an, %cs)']).split('\n')
console.log(`prototype ${REF} @ ${commit[1]}`)

// ---------------------------------------------------------------- 2. Build and serve

const connect = join(DIR, 'connect')
execFileSync('npm', ['ci', '--no-audit', '--no-fund', '--silent'], { cwd: connect, stdio: 'inherit' })
execFileSync('npm', ['run', 'build', '--silent'], { cwd: connect, stdio: 'inherit' })

/** The prototype's own server. A short round lets the live call reach its recap. */
async function serve(port, roundSeconds) {
  const server = spawn(process.execPath, ['server.js'], {
    cwd: DIR,
    env: { ...process.env, PORT: String(port), ROUND_SECONDS: String(roundSeconds), DUOS_DEMO_PASSWORD: '', RENDER: '' },
    stdio: 'pipe',
  })
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve)
    server.once('exit', (code) => reject(Error(`prototype server exited (${code})`)))
  })
  return server
}

// ---------------------------------------------------------------- 3. Photograph

await mkdir(OUT, { recursive: true })

// A steady tone for the fake microphones, so the speaking rings light up.
const tone = join(tmpdir(), 'duos-tone.wav')
{
  const samples = 48000 * 2
  const wav = Buffer.alloc(44 + samples * 2)
  wav.write('RIFF')
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(48000, 24)
  wav.writeUInt32LE(96000, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(samples * 2, 40)
  for (let i = 0; i < samples; i++) wav.writeInt16LE(Math.round(9000 * Math.sin((i * 2 * Math.PI * 220) / 48000)), 44 + i * 2)
  await writeFile(tone, wav)
}

const browser = await chromium.launch({
  args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${tone}`, '--autoplay-policy=no-user-gesture-required'],
})
const open = async (url) => {
  // Wider than 600px, or a live call drops the phone frame and fills the screen.
  const context = await browser.newContext({ viewport: { width: 640, height: 1000 }, deviceScaleFactor: 2, permissions: ['microphone'] })
  const page = await context.newPage()
  await page.goto(url)
  await dress(page)
  return page
}
// The phone alone: no presenter panel, nothing behind its rounded corners, and
// no shadow (it would fill the corners of the cut-out; the deck draws its own).
// A reload drops it, so it goes on again after one.
async function dress(page) {
  await page.waitForTimeout(1200)
  await page.addStyleTag({
    content:
      'aside, .fixed { display: none !important } body, #root > div { background: transparent !important } [class*="rounded-[56px]"] { box-shadow: none !important }',
  })
}
const shot = async (page, name, wait = 300) => {
  await page.waitForTimeout(wait)
  await page.locator('[class*="rounded-[56px]"]').screenshot({ path: `${OUT}${name}.png`, omitBackground: true })
  console.log(`public/assets/connect/${name}.png`)
}
const live = async (page) => {
  await page.getByRole('button', { name: 'Duos', exact: true }).click()
  const frame = page.frameLocator('iframe[title="Live Character Chat"]')
  await frame.locator('#find').waitFor()
  return frame
}

// The app: home, Lily, Rooms and the safety tab.
let server = await serve(3107, 180)
{
  const page = await open('http://127.0.0.1:3107')
  await shot(page, 'home')

  await page.getByRole('button', { name: 'Call Lily', exact: true }).click()
  await shot(page, 'lily', 6500)
  await page.getByRole('button', { name: 'End call', exact: true }).click()
  await page.waitForTimeout(800)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(800)

  await page.getByRole('button', { name: 'Unlock with Super' }).click()
  await shot(page, 'paywall', 700)
  await page.getByRole('button', { name: 'Try 1 week for free' }).click()
  await shot(page, 'room-setup', 900)
  await page.getByRole('button', { name: 'Enter room' }).click()
  await shot(page, 'room', 5000)
  await page.reload()
  await dress(page)

  await page.getByRole('button', { name: 'How we keep calls safe' }).click()
  // The card sits low on home, and the tab keeps that scroll; start at the top.
  await page.evaluate(() => document.querySelectorAll('*').forEach((el) => (el.scrollTop = 0)))
  await shot(page, 'safety', 800)
  await page.context().close()
}

// A live Duos call between two browsers: the lobby, the call with hints open.
{
  const [a, b] = await Promise.all([open('http://127.0.0.1:3107'), open('http://127.0.0.1:3107')])
  const [fa, fb] = await Promise.all([live(a), live(b)])
  await shot(a, 'duos-lobby')
  await fa.locator('#find').click()
  await fa.getByText('Waiting for a partner…', { exact: true }).waitFor()
  await fb.locator('[data-character="Zari"]').click()
  await fb.locator('#find').click()
  for (const f of [fa, fb]) await f.getByText(/^Connected\./).waitFor({ timeout: 30_000 })
  await fa.locator('#help').click()
  await fa.locator('#partner.speaking').waitFor({ timeout: 15_000 }).catch(() => {})
  await shot(a, 'duos-call', 1500)
  await Promise.all([a.context().close(), b.context().close()])
}
server.kill()

// The recap needs a finished round; a 6-second one gets there.
server = await serve(3108, 6)
{
  const [a, b] = await Promise.all([open('http://127.0.0.1:3108'), open('http://127.0.0.1:3108')])
  const [fa, fb] = await Promise.all([live(a), live(b)])
  await fa.locator('#find').click()
  await fa.getByText('Waiting for a partner…', { exact: true }).waitFor()
  await fb.locator('[data-character="Zari"]').click()
  await fb.locator('#find').click()
  await fa.getByText('Chat complete!', { exact: true }).waitFor({ timeout: 45_000 })
  await shot(a, 'duos-recap', 600)
  await Promise.all([a.context().close(), b.context().close()])
}
server.kill()
await browser.close()

// ---------------------------------------------------------------- 4. What was shot

await writeFile(`${OUT}source.json`, JSON.stringify({ repo: REPO, ref: REF, commit: commit[0], summary: commit[1] }, null, 2) + '\n')
console.log('public/assets/connect/source.json')
