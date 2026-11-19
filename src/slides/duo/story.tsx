import { Field, Head } from './primitives'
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
