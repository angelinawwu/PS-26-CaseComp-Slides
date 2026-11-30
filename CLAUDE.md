# Working rules

## Commit continuously
- Commit after every meaningful edit (a slide changed, a component added, copy revised) — don't batch a session's work into one commit at the end.
- Keep each commit small and scoped, with a message that says what changed (e.g. `Slide 4: tighten market-size copy`).
- Never leave the working tree with uncommitted changes at the end of a turn.

## Keep SCRIPT.md in step with the slides
- The phone view's script (`src/deck/script.ts`) reads SCRIPT.md live: section `### N` is slide N of the story deck, and each `**[CLICK]**` is one step on that slide.
- Whenever a slide's words, steps or position in the story deck change, update its SCRIPT.md section in the same commit: the `On the slide:` / `Step N:` quotes, the spoken lines, the `[CLICK]`s, and the numbering of every section after it.
- A story slide with no section shows "Not in SCRIPT.md yet" on the phone, and the dev console lists them.
