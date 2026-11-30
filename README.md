# Duolingo Duos deck

The web slideshow for our Duolingo case competition pitch. **Duolingo Duos** (first built as Duolingo Connect) lets learners talk
with Lily (AI), a real learner (a live call, in character), or a whole room. The prototype is
Elisa and Ansu's, on the `design/design-check` branch of
[Duolingo-PS-2026-CaseComp](https://github.com/ansulee1216/Duolingo-PS-2026-CaseComp), and every
phone on the slides is a photograph of its latest push. The team's research and
problem statement are in [BRIEF.md](BRIEF.md),
and the visual rules are in [ART-DIRECTION.md](ART-DIRECTION.md). Duolingo is the client, so the deck
uses Duolingo's look.

The deck engine (stage scaling, page turns, stepped slides, the path, edit mode, the cut) is the
same one as svsd-deck and the DESMA 141 deck, re-skinned for Duolingo.

## Run

    npm install
    npm run dev      # http://localhost:5196

| Key | Does |
| --- | --- |
| → ↓ space PageDown | next step, or next slide |
| ← ↑ PageUp | back |
| Home / End | first / last slide |
| `G` | the path: every slide as a lesson node, by unit (also: rest the pointer on the dots at the bottom) |
| `1`–`9` | jump to a unit |
| `F` | fullscreen (`Esc` leaves) |
| `D` | switch deck: Original ⇄ Story (also: the faint handle top left) |
| `E` | edit mode |

The screen edges also turn the page. `#N` in the address is the slide number. `?final` opens every
stepped slide already finished.

## Two decks

The repo holds two running orders over one set of slides, both in `src/slides/registry.ts`:

- **Original** (`pitch`): the deck as first built, team and agenda up front.
- **Story** (`story`): the cut in [SCRIPT.md](SCRIPT.md), about 9:05, built around the
  judging rubric (value prop, MVP execution, technical fluency, delivery). It opens on the hook
  ("Language learning f\*cking sucks."), earns the problem statement through short statement
  slides, shows every alternative missing a piece, then goes Product (features, safety, the
  call), Growth, Built with AI (architecture first), and closes on the ask and a callback to
  the first line that hands over to the live demo. Its own slides live in
  `src/slides/duo/story.tsx`, `src/slides/duo/product.tsx` and `src/slides/duo/market.tsx`.

`D` switches, staying on the same slide when both decks have it (or the nearest one before it that
they share). The browser remembers the choice, and `?deck=story` or `?deck=pitch` in the address
overrides it, so a link always opens the deck it names. Each deck has its own cut, and slides they
share keep one set of notes. `DECK_NAME=story npm run export` photographs the story deck.

## Edit mode: the run sheet

Press `E` (or the faint pencil, top left). A panel opens on the right for the current slide:

- **Presenter**: who presents it.
- **Time on slide**: `0:45` or `45`. The bar under it adds every slide's time against the slot
  (`TALK_SECONDS` in `src/deck/config.ts`, 10:00 for now) and shows this slide's share. It turns red
  when the deck runs over. The path shows the running clock too.
- **Speaker notes**.
- **Footage** and **MVP** clips that belong on the slide, each with an "in hand" checkbox. They
  show as tags on the slide. Untick "Tags on slide" to see it clean.

While `npm run dev` is running, every edit is written to `notes/slide-notes.json`. Commit it, and
teammates get the same run sheet on `git pull`.

## The prototype

The phone screens on the slides are photographs of the prototype's latest push to
`design/design-check`, so the deck follows whatever the team last pushed:

- **`npm run dev` checks GitHub first** (`tools/prototype-check.mjs`). If the prototype has a
  commit the screens weren't shot from, it reshoots them before the deck opens (about a
  minute). Commit the new PNGs once they look right. Offline, it skips the check.
  `PROTOTYPE_CHECK=0 npm run dev` skips it on purpose.
- **`npm run connect`** reshoots by hand (`tools/connect.mjs`). It clones the prototype into
  `.prototype/` (gitignored), checks out the newest commit, builds it, runs its server, and
  drives every feature in headless Chromium. The live Duos call is a real one: two browsers
  with fake microphones, matched by the prototype's own server. `PROTOTYPE_REF=<branch>` shoots
  another branch.
- `public/assets/connect/source.json` records the commit the screens came from. The "This deck
  updates itself" slide prints it.

The screens are `home`, `lily`, `duos-lobby`, `duos-call`, `duos-recap`, `paywall`,
`room-setup`, `room` and `safety` (the `Screen` type in `src/slides/duo/connect.tsx`).
`precall`, `matching`, `call`, `guardian` and `recap` are from the earlier, simulated build;
only the Original deck uses them.

**The live demo is its own section, after the talk**, on the hosted prototype with two phones,
so the Story deck shows each feature on its own slide instead of driving the prototype. The
Original deck's demo slide still runs the older single-file build
(`public/assets/connect/connect.html`) live: `L` calls Lily, `P` a simulated person, `G` the
safety filter, `Esc` ends the call.

## The cut

The faint eye (top right) opens every slide as a thumbnail. Click one to set it aside: it stays in
the repo, but the deck skips it, the path leaves it off, and its time drops out of the total. This
is how to make the 5-minute version without deleting anything. It's saved per browser.

## Adding a slide

1. Write the component in `src/slides/duo/slides.tsx`. Draw it at 1920×1080 with the primitives in
   `primitives.tsx` (`Field`, `Head`, `Card`, `Chip`, `Bubble`, `Owl`, `Glyph`, `Appear`). Put its
   layout in `slides.css`.
2. Add one entry to `src/slides/registry.ts`, in deck order.
3. If it starts or ends a unit, update `src/deck/chapters.ts`.
4. Put assets under `public/assets/`.

For click-through builds, call `useSteps('id', count)` and gate pieces with
`<Appear on={step > n}>`. "What learners told us" is an example. To replace a stub, swap
`stubs.X` in the registry for a real component.

**Serious slides.** Set `serious: true` on a registry entry, and wrap it in
`<Field serious>`. Duolingo's styling goes away (plain Helvetica, black on white), and the slide
drops in from above. The problem statement uses this for the "remove it when we get serious"
moment.

**Special turns.** `KINDS` in `src/deck/turn.ts` sets the transition for a pair of slides:
`iris` opens the next slide out of a `data-iris` dot, and `morph` flies shared `data-morph` pieces
between slides. The agenda currently opens into the problem section through its first lesson node.

## Stills

    npm run export   # with npm run dev running

This saves one PNG per slide to `export/`, which works as a backup deck or a PDF. If Vite picked
another port, use `DECK_URL=http://localhost:5197 npm run export`.
