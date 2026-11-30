import { PeerAvatar } from './avatars'
import { Appear, Bubble, cx, Field, Glyph, Head, hue } from './primitives'
import { FINAL, useShown, useSteps } from './useSteps'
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

// ---------------------------------------------------------------- Problem

/** Duo's word bank: what a lesson actually asks you to do. */
const TILES = ['Un', 'café', 'por', 'favor', 'leche', 'té']

/** Fills the (Uno)lingo stub for this cut: the game is great, at the wrong skill. On the click the tiles go quiet. */
export function Game() {
  const step = useSteps('game', 2)
  return (
    <Field className="say game">
      <Head y={170} width={1680} title="A great game." />
      <ul className={cx('tiles', step > 0 && 'is-spent')}>
        {TILES.map((word, i) => (
          <li key={word} style={{ transitionDelay: step > 0 ? `${40 * i}ms` : '0ms' }}>
            {word}
          </li>
        ))}
      </ul>
      <Appear on={step > 0} delay={200} as="p" className="say-line" style={hue('beetle')}>
        …for a <em>different</em> skill.
      </Appear>
    </Field>
  )
}

/**
 * The freeze: a barista asks at full speed, and you've got "Uh". It plays by
 * itself once the page lands: the question, then the "Uh", then the dots one at
 * a time, on an uneven beat, the way you actually stall.
 */
export function Freeze() {
  const on = useShown(true, true)
  return (
    <Field className={cx('freeze', on && 'is-on', FINAL && 'is-final')}>
      <div className="story-tile freeze-them">
        <PeerAvatar preset={1} />
      </div>
      <Appear draw className="freeze-ask">
        <Bubble toward="right">¡Buenas! ¿Qué te pongo?</Bubble>
      </Appear>
      <p className="freeze-uh">
        <span className="freeze-word">Uh</span>
        <span className="freeze-dot">.</span>
        <span className="freeze-dot">.</span>
        <span className="freeze-dot">.</span>
      </p>
    </Field>
  )
}

/** Why nobody practices the freeze. The first fear steps back when the worse one arrives. */
export function Fear() {
  const step = useSteps('fear', 2)
  return (
    <Field className="fear">
      <p className={cx('say-line fear-first', step > 0 && 'is-past')}>
        Talking to strangers
        <br />
        is scary.
      </p>
      <Appear on={step > 0} as="p" className="say-line fear-second" style={hue('beetle')}>
        Talking <em>badly</em> to strangers
        <br />
        is scarier.
      </Appear>
      <Appear on={step > 0} delay={500} as="p" className="fear-source">
        About 1 in 3 language learners has real language anxiety. (Horwitz, 2001)
      </Appear>
    </Field>
  )
}

// ---------------------------------------------------------------- Solution

/** The answer to the problem statement, named before it's explained. The colour comes back with Duo and a friend singing a duet. */
export function Enter() {
  return (
    <Field className="enter">
      <Head
        kicker="Enter"
        color="macaw"
        y={300}
        width={860}
        size="large"
        title={
          <>
            Duolingo
            <br />
            <em>Duos</em>
          </>
        }
      >
        <p>Practice the scary part, without the scary part.</p>
      </Head>
      <img className="enter-art" src="/assets/art/duet.png" alt="" draggable={false} />
    </Field>
  )
}

// ---------------------------------------------------------------- Close

/**
 * The callback. The hook comes back in its own plain type, gets struck through,
 * and Duo's voice finishes the sentence.
 */
export function TalksBack() {
  const step = useSteps('talks-back', 2)
  return (
    <Field className="talks-back">
      <p className="talk-quote">
        Language learning
        <br />
        <span className={cx('talk-struck', step > 0 && 'is-struck')}>
          f*cking <b>sucks.</b>
        </span>
      </p>
      <Appear on={step > 0} delay={380} as="p" className="say-line talk-back" style={hue('feather')}>
        <em>talks back.</em>
      </Appear>
    </Field>
  )
}
