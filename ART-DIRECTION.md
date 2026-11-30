# Visual direction

Duolingo is the client, so the deck looks like Duolingo. It should feel like one of their lessons,
not a deck about them.

- **Field:** white. One typeface: Nunito, standing in for Duolingo's Feather Bold and DIN Next
  Rounded, which are licensed to Duolingo. Titles are 76px at weight 900, Eel `#4b4b4b`, sentence
  case. Body text is 30px at weight 600, Wolf `#777`. Use only two text sizes: body (30) and small
  (22).
- **Kicker:** a small uppercase unit label in the unit's colour sits over each title, the way Duo
  labels a unit. Highlight one key word with `<em>`, which picks up the unit colour.
- **Palette:** use Duolingo's colour names, from `src/index.css`. Feather `#58cc02`, Macaw
  `#1cb0f6`, Beetle `#ce82ff`, Fox `#ff9600`, Bee `#ffc800`, Cardinal `#ff4b4b`. Swan `#e5e5e5`
  is for borders. Each unit has one colour: Intro feather, Problem beetle, Solution macaw, Demo
  and Product cardinal (the features, safety and the call), Growth fox, Built with AI beetle
  (the prototype marks Lily, its AI, in beetle), Close feather. Humpback `#2b70c9` is in the
  palette but no story unit uses it now.
- **Depth comes from the lip, not shadows:** cards, chips and nodes sit on a darker band of their
  own colour (`--x-lip`), like Duo's buttons. White cards get a 3px Swan border with a 7px Swan
  bottom. A card that's picked out (`<Card color>`) looks like Duo's selected answer: a pale wash
  and a border in the same colour. Glyphs stand on a lip too, a darker copy of themselves just
  below, and never get an outline. Avatar tiles sit on a darker shade of their own backdrop, not
  on grey.
- **Characters:** the owl (`<Owl>`) is our own drawing in Duo's colours. Swap in the real mascot if
  Duolingo gives us brand assets. Lily and the learner avatars are Ansu's drawings from the
  Duolingo Duos prototype (`avatars.tsx`), so the slides and the demo show the same people.
  Characters speak in `<Bubble>`s, as they do in lessons.
- **Duolingo's own illustrations** (`public/assets/art/`): a few real scenes, cropped to the
  drawing on a transparent field. Use them bare, with no card, border or lip, at most one per
  slide, in an empty corner, arriving with the line they illustrate. A drawing that is cut off
  at the bottom sits on the slide's bottom edge. They're the one exception to one unit colour
  per slide. So far: a Lunar New Year family (Why a real person). Duo the traveller (Who it's
  for) is only in the Original deck now.
- **The product:** always show it as the real prototype in its phone, either a photographed
  `<Phone>` or the live `<LiveConnect>`, never a redrawn mock. To point at part of a screen
  (the call slide, Every fear, designed out), drop a numbered unit-colour pin on the phone, ringed in white, rather
  than redrawing the screen. The phone is the one thing on a slide
  that gets a soft drop shadow, because it's an object in the room and not a piece of the page.
  The one photo in the deck is the team's booth mockup on the growth slide, framed like a card
  (Swan border on its lip), with no shadow.
- **Statement slides** (the story deck): one sentence at 120px, weight 900, left on the 120px
  margin, with no kicker. A second sentence can arrive on a click; the first then steps back to
  Hare, so there is only ever one thing to read. The only sizes past that are the cover's 148 (also
  the streak count) and the freeze's 400px "Uh…", which is the picture, not text.
- **Serious slides:** these drop all of the above for plain Helvetica, light weight, black on white,
  with no colour. Use one or two, at the turn where we stop being playful (the problem
  statement). The contrast does the work, so don't dilute it. The story deck uses both: the hook
  ("Language learning f\*cking sucks.") and the problem statement. When the hook comes back as the
  closing callback, it is quoted in its own Helvetica on a Duo slide, the one time the two meet.
- **Stubs:** placeholder slides use dashed cards and a yellow "To build" sticker. Nothing dashed
  should reach the final deck.
- **Motion:** slides drift. Things that arrive on a click fade up. Stickers and bubbles pop with a
  slight overshoot (`--motion-pop`), which is Duo's springiness, out of their tail. Exits are faster
  than entrances. The cover cuts to the hook with no turn at all (`cut` in `turn.ts`): a punchline
  doesn't travel. Reduced motion only fades.
- **Avoid:** gradients, drop shadows (except under the phone), more than one unit colour on a slide (except the agenda and
  the team), centred text-heavy layouts, and emoji (use `<Glyph>`).
