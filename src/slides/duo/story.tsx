import { PeerAvatar } from './avatars'
import { Appear, Bubble, Field, Glyph, Head, hue } from './primitives'
import { useSteps } from './useSteps'
import './story.css'

/*
 * The story cut's own slides (SCRIPT.md), in deck order. Most are statement
 * slides: one sentence, no kicker, and the talking happens out loud. The rest
 * of the story deck is shared with the pitch (slides.tsx).
 */

// ---------------------------------------------------------------- Hook

/** The first thing after the cover, cut in with no turn at all (turn.ts). */
export function Hook() {
  return (
    <Field serious className="hook">
      <Head
        y={360}
        width={1680}
        title={
          <>
            Language learning
            <br />
            f*cking <b>sucks.</b>
          </>
        }
      />
    </Field>
  )
}

/** A finished lesson's tick, white on its node. */
function Tick() {
  return (
    <svg viewBox="0 0 48 48" width="64" height="64" aria-hidden="true">
      <path d="m12 25 8 8 16-17" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** The one sentence four years of school leave you with; the years arrive on the click. */
export function Biblioteca() {
  const step = useSteps('biblioteca', 2)
  return (
    <Field className="biblioteca">
      <div className="story-tile bib-you">
        <PeerAvatar preset={0} />
      </div>
      <Bubble toward="left" className="bib-bubble">
        ¿Dónde está la biblioteca?
      </Bubble>
      <div className="bib-years" style={hue('feather')}>
        {[1, 2, 3, 4].map((year, i) => (
          <Appear key={year} on={step > 0} delay={70 * i} className="bib-year">
            <span className="lesson-node">
              <Tick />
            </span>
          </Appear>
        ))}
        <Appear on={step > 0} delay={320} as="p" className="bib-caption">
          4 years of
          <br />
          high school Spanish
        </Appear>
      </div>
    </Field>
  )
}

/** Duo's streak screen, then the thing a thousand days didn't buy. */
export function Streak() {
  const step = useSteps('streak', 2)
  return (
    <Field className="streak">
      <div className="streak-flame">
        <Glyph name="flame" size={300} />
      </div>
      <p className="streak-count">
        <span>1,000</span>
        day streak
      </p>
      <Appear on={step > 0} as="p" className="streak-but">
        Still can’t order a coffee.
      </Appear>
    </Field>
  )
}
