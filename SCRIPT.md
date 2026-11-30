# Duolingo Duos: presentation script (v3, the story deck, ~9:30)

Read-along script for the **Story** deck (`npm run dev` → localhost:5196, then `D` or
`?deck=story`). The slides carry a line or two;
everything else is spoken from here. Same conventions as the svsd and DESMA 141 scripts.

**How to read this:**
- **[CLICK]** = press → once (a step on the same slide, or the next slide).
- **On the slide** = the only words the slide shows. If it isn't listed, it isn't on the slide.
- The **name** in each slide's heading is who speaks it. Whoever is speaking holds the clicker.
- **→ Name** = handoff. Pass the clicker, and the next speaker starts on the next slide.
- **(0:20)** = the time budget for that slide. The whole talk is budgeted at 9:30, which leaves
  30 seconds of slack under 10 minutes.
- ⚠ = check before presenting (list at the bottom).

**The shape:** start blunt, make the room nod, find the one moment Duolingo never practices
(the freeze), and state the problem. Then show the product **feature by feature**, explain the
**design choices** behind it, show how we'd **grow** it, and show how **AI** got us here.
Close on the callback, and hand over to the live demo.

**The demo is its own section, after this talk.** So the slides don't drive the prototype.
Each feature gets one slide with a "Live in the demo" tag, and the talk names what to watch
for. Don't demo on the slides. The phones on the slides are photographs of the prototype's
latest push (see "The screens update themselves" below).

**What we're scored on, and where it lands:**

| Judged on | Where |
| --- | --- |
| Product management | The problem (6–10), why a real person (12), the features (13–15), the metrics (23) |
| Product design | The Design unit (16–19), plus the call flow on 14 |
| Product marketing | The Growth unit (20–23) |
| Use of AI | Built with AI (24–25), plus Lily in the product (13) |

## Who says what

Each of us takes the part we worked on.

| Speaker | Role | Slides | Their part | Time |
| --- | --- | --- | --- | --- |
| **Angelina** | Product design | 1–5, 16–19, 26–27 | The hook, the design choices, the close | ~3:10 |
| **Annabella** | Product growth | 6–7, 20–23 | What Duolingo gets right, then all of growth | ~2:15 |
| **Elisa** | Product management | 8–10, 14, 24–25 | The freeze, the problem, the live call, how we built with AI | ~2:30 |
| **Ansu** | Product management | 11–13, 15 | The solution, why a real person, Lily, Rooms | ~1:35 |

Elisa and Ansu built the prototype together: Elisa presents the live call, Ansu presents Lily
and Rooms.

The handoffs, in order: Angelina → Annabella (6) → Elisa (8) → Ansu (11) → Elisa (14) →
Ansu (15) → Angelina (16) → Annabella (20) → Elisa (24) → Angelina (26).

---

## Hook · Angelina (1:10)

### 1 · Cover · Angelina (0:10)
**On the slide:** the cover (Duolingo Duos, the owl, Lily and a learner).

> Hi. Before we show you anything, we want to say something about language learning.

**[CLICK]** *(a hard cut: no page turn, the Duo colours are simply gone)*

### 2 · The hook (serious) · Angelina (0:10)
**On the slide:** "Language learning f\*cking sucks." Plain Helvetica, black on white.

> *(Let it sit for a beat. Don't read it out.)*
>
> Sorry. But everyone in this room has felt it.

**[CLICK]** *(the colour rises back up from below)*

### 3 · Who we are · everyone, in card order (0:20)
**On the slide:** the four of us as Duolingo avatars, each with a role.

> **Angelina:** I'm Angelina, product design.
>
> **Annabella:** Annabella, growth.
>
> **Elisa:** Elisa, product management.
>
> **Ansu:** And Ansu, also PM. Elisa and I built the prototype.
>
> **Angelina:** And we've all been there.

**[CLICK]**

### 4 · ¿Dónde está la biblioteca? · Angelina (0:15)
**On the slide:** a learner, saying "¿Dónde está la biblioteca?"
Step 2: four finished lesson nodes, "4 years of high school Spanish"

> Raise your hand if you took a language in school.

**[CLICK]** *(the four years tick in)*

> We can find the library. We just can't talk to anyone once we're there.

**[CLICK]**

### 5 · The streak · Angelina (0:15)
**On the slide:** Duo's flame, "1,000 day streak"
Step 2: "Still can't order a coffee."

> So we downloaded Duolingo. Some of us kept a streak going for years.

**[CLICK]**

> And still, put us in a café in Madrid and we freeze at the counter.

**→ Annabella** **[CLICK]** *(new unit: the page rises from below)*

---

## Problem · Annabella, then Elisa (1:35)

### 6 · What Duolingo gets right · Annabella (0:20)
**On the slide:** "What Duolingo gets right," "Whatever we add has to keep all three." Three
glyphs: Instant rewards, A reason to come back, The owl.

> To be clear, the owl isn't the problem. Duolingo made people *want* to practice, every day.
> XP the moment a lesson ends, a streak to protect, a mascot people love. Whatever we add has
> to keep all three.

**[CLICK]**

### 7 · A great game · Annabella (0:15)
**On the slide:** "A great game." over a Duo word bank (Un · café · por · favor · leche · té)
Step 2: the tiles go grey, "…for a *different* skill."

> But most of that time goes into tapping word tiles.

**[CLICK]**

> The lessons train you to recognize a language, not to speak it.

**→ Elisa** **[CLICK]**

### 8 · The freeze · Elisa (0:20)
**On the slide:** a barista: "¡Buenas! ¿Qué te pongo?" Then, by itself, a giant "Uh", and the
dots one at a time.

> *(Let the dots finish.)* This is the moment that matters. A real person, at full speed, in
> slang you've never seen, waiting for you. It's the one thing Duolingo never lets you practice.

**[CLICK]**

### 9 · Why nobody practices it · Elisa (0:20)
**On the slide:** "Talking to strangers is scary."
Step 2: the first line steps back; "Talking *badly* to strangers is scarier."

> So why not just find someone to talk to? Because you're putting your face and voice in
> front of a stranger, while you sound like a five-year-old.

**[CLICK]**

> And it can be unsafe. ⚠ So most learners never get past the "uh."

**[CLICK]** *(drops in from above: the serious page)*

### 10 · The problem (serious) · Elisa (0:20)
**On the slide:** the problem statement.

> So here's our problem: real speaking skill, meaning natural conversation, slang and
> confidence, is hard to build without losing what makes Duolingo fun.
>
> What if you could practice the scary part, without the scary part?

**→ Ansu** **[CLICK]** *(the colour comes back for the Solution unit)*

---

## Solution · Ansu (0:50)

### 11 · Talk with Lily or a real learner · Ansu (0:25)
**On the slide:** "Talk with Lily or a *real learner*," "Your avatar does the talking. Then,
when you're ready, a whole room." Two phones: the Connect home screen, and a call with Lily.

> That's Duolingo Duos. It lives in a new Connect tab, right next to your lessons, and it
> gives you three ways to talk: Lily, our AI; Duos, a real learner; and Rooms, a whole group.
> You never have to show your face.

**[CLICK]**

### 12 · Why a real person · Ansu (0:25)
**On the slide:** Lily's tile, "Lily gets you talking." "Always there, but too agreeable to push
you."
Step 2: Lily's line steps back; a learner's tile, "People get you *fluent*." "Slang, humour, and
someone counting on you."

> Why not just talk to an AI? Lily is a great warm-up. But she's too agreeable to push you.

**[CLICK]**

> A real person brings slang, humour and someone counting on you to show up. Lily gets you
> talking. People get you fluent.

**[CLICK]** *(Ansu keeps the clicker)*

---

## Features · Ansu, then Elisa, then Ansu (1:20)

*Each feature slide has a "Live in the demo" tag. Name the feature, say what to watch for in
the demo, and move on.*

### 13 · Warm up with Lily · Ansu (0:20)
**On the slide:** "Features · 1 of 3." "Warm up with *Lily*," "Our AI partner. Nobody is
listening yet." Always available; Real slang, at natural speed; Topic chips when you're stuck.
The Lily call on a phone.

> Feature one is Lily. She's always on, she speaks at natural speed with real slang, and if
> you blank, topic chips like "Order like a local" give you something to say. In the demo,
> you'll hear her.

**→ Elisa** **[CLICK]**

### 14 · A real call, in character · Elisa (0:35)
**On the slide:** "Features · 2 of 3." "A real call, in *character*," "Duos matches you with a
real learner. Voice only." Three phones, one per click: "Pick a character," "Talk; only the
character's voice is sent," "Earn XP, keep a phrase."

> Feature two is the heart of it: Duos, a live voice call with a real person. First, you pick
> a character: Lily or Zari.

**[CLICK]**

> Then you're matched. Your voice runs through a character filter on your own phone, so your
> partner hears Lily, not you. You each get a scenario, like making weekend plans, with hints
> if you need them.

**[CLICK]**

> Three minutes later, you get XP and a casual phrase to keep. In the demo, we'll make this
> call live, between two phones.

**→ Ansu** **[CLICK]**

### 15 · Rooms · Ansu (0:25)
**On the slide:** "Features · 3 of 3 · Super." "Rooms: walk into a *conversation*," "Walk up
to someone and you're talking." One on one, or a group; Matched by language and level; Help
others with what you know; A reason to go Super. The room setup and the living room.

> Feature three is Rooms, for Super subscribers. You set your language and level, and what
> you can help others with, then walk around a living room. Walk up to someone, and you're
> talking: one on one or in a group. It gives people a reason to upgrade, and it's the last
> step up, which Angelina will explain.

**→ Angelina** **[CLICK]** *(new unit: Design)*

---

## Design · Angelina (1:45)

### 16 · Safe by design · Angelina (0:30)
**On the slide:** "Safe by design," "The biggest barrier, so it came first." In the prototype:
Avatars, never cameras; Voice disguised on your phone; Filter fails? The call ends; No audio
recorded. At launch (in grey): Age-verified pools; Personal info muted live; One-tap report &
block. The Safety tab on a phone.

> Talking to strangers is the biggest barrier, so we designed safety first. The prototype
> already does four things. Avatars only, never a camera. Your voice is disguised on your own
> phone, so your real voice never leaves it. If the filter ever fails, the call ends on the
> spot instead of falling back to your real voice. And nothing is recorded.
>
> Launch adds age-verified pools for adults, teens and kids, live muting of phone numbers and
> handles, and one-tap report and block.

**[CLICK]**

### 17 · A ladder, not a leap · Angelina (0:20)
**On the slide:** "A ladder, not a *leap*," "Each step adds one new kind of pressure." Three
lesson nodes climbing, one per click: Lily (Nobody is listening), Duos (One person, in
character), Rooms (A crowd, when you're ready).

> The biggest design choice is the order. Lily first, where nobody is listening.

**[CLICK]**

> Then one real person, but you're in character.

**[CLICK]**

> Then a whole room. Nobody goes from word tiles to a crowd of strangers in one jump.

**[CLICK]**

### 18 · Built to lower the stakes · Angelina (0:35)
**On the slide:** "Built to lower the *stakes*." Four choices, one per click, each dropping a
numbered pin on the live call screen: A character, not a camera; Half the plan each; Help
only you can see; Three minutes, then done.

> Then every screen of the call takes a little fear out. You're a character, so a mistake
> feels like Lily's, not yours.

**[CLICK]**

> You each get half of the plan. One of you has to be home by eight, the other can't meet
> until seven, so there's a real reason to talk.

**[CLICK]**

> "Help me say it" opens hints only on your screen. Your partner never sees you ask.

**[CLICK]**

> And a round is three minutes: short enough to say yes to, like a lesson.

**[CLICK]**

### 19 · Feels like Duolingo, because it is · Angelina (0:20)
**On the slide:** "Feels like Duolingo, *because it is*." A tab next to Learn, not a new app;
Duo's buttons, colours, type and sounds; Ends like a lesson: XP and a phrase; Streak, gems and
hearts stay in view. The Connect home screen and the recap.

> And we kept everything that already works. It's a tab, not a new app. It uses Duo's
> buttons, colours and sounds. And every call ends like a lesson, with XP. That's how we keep
> all three things Annabella started with.

**→ Annabella** **[CLICK]** *(new unit: Growth)*

---

## Growth · Annabella (1:40)

*(The growth unit follows the team's go-to-market doc, `Duolingo Product Marketing
Overview.pdf`.)*

### 20 · Who it's for · Annabella (0:25)
**On the slide:** "You learned the words."
Step 2: the first line steps back; "Now *use* them." Three pillars: Speak your streak, Safety
first, From the app to the airport.

> Our first audience is Duolingo's own learners. They have the words and nobody to use them
> with. Then travellers and students going abroad.

**[CLICK]**

> Our message comes down to three things: speak your streak, safety first, and from the app to
> the airport.

**[CLICK]**

### 21 · Duos booths at the airport · Annabella (0:25)
**On the slide:** "Duos booths at the *airport*," "Turn your layover into a conversation." "~20
booths, all linked." The team's booth mockup.

> We launch where people need a language most: international airports. A green Duolingo
> booth at your gate. Pick the language you're flying to, pick up the phone, and you're
> talking to a traveller at another airport. Around twenty booths, all linked, so someone is
> always on. Then creators, airlines and study-abroad programs carry it further.

**[CLICK]**

### 22 · Launch in three phases · Annabella (0:25)
**On the slide:** Duo's progress bar with three stops, filling one per click: Beta, Launch
week, After launch.

> A beta for learners on a 30-day streak, who can invite friends.

**[CLICK]**

> Then launch week: the booths open, and creators livestream them.

**[CLICK]**

> After launch, conversation streaks and weekly speaking quests keep people coming back.

**[CLICK]**

### 23 · How we'd know it works · Annabella (0:25)
**On the slide:** one target per click. Activate: "7 days" to a first call. Retain: "3+" calls
in the first month. Stay safe: "<1%" of calls reported.

> We'd know it works if people make a first call within seven days of setup,

**[CLICK]**

> make three or more calls in their first month,

**[CLICK]**

> and fewer than one percent of calls get reported. Safety is a metric, not a promise.

**→ Elisa** **[CLICK]** *(new unit: Built with AI)*

---

## Built with AI · Elisa (0:55)

### 24 · AI was our fifth teammate · Elisa (0:35)
**On the slide:** "AI was our *fifth teammate*." Six cards: Research (Meetings into
decisions), Engineering (An agent built the live call), Design (Characters on demand),
Marketing (A booth before a budget), Testing (Robots test every call), Story (This deck).

> Lily is AI in the product. But AI was also on our team, in every part of this case. ⚠
> AI meeting notes turned our team calls into a brief. A coding agent, Codex, built the live
> call: the voice filter and the matching. Image models drew Lily and Zari, and the airport
> booth you just saw is an AI mockup. Before every rehearsal, a robot test runs a real call
> between two browsers with fake microphones and measures the pitch of the voice filter. And
> Claude Code built this deck, in Duolingo's own style.

**[CLICK]**

### 25 · This deck updates itself · Elisa (0:20)
**On the slide:** "This deck *updates itself*," "Every phone you saw today came from the
latest push." Duo's progress bar with four stops, one per click: Push, Build, Call, Shoot.
Under it, the prototype commit the screens were shot from.

> And our favourite: when we push a change to the prototype,

**[CLICK]**

> the deck pulls it and builds it,

**[CLICK]**

> two robot browsers make a real Duos call,

**[CLICK]**

> and fresh screens land on these slides. *(Point at the commit line.)* That's the commit you're
> looking at.

**→ Angelina** **[CLICK]** *(new unit: Close)*

---

## Close · Angelina (0:15)

### 26 · The callback · Angelina (0:10)
**On the slide:** the hook again, in its own Helvetica: "Language learning f\*cking sucks."
Step 2: a line strikes through "f\*cking sucks.", and Duo's green answers: "talks back."

> We started by saying language learning sucks.

**[CLICK]**

> With Duos, it finally talks back.

**[CLICK]**

### 27 · Thank you · Angelina (0:05)
**On the slide:** the owl, "¡Gracias!", "Thank you!", "Next: Duos, live."

> Thank you. Now let's make a real call.

*(Hand over to the demo. For Q&A, questions go to the part each of us presented: design and
safety to Angelina, growth to Annabella, the problem, the live call and AI to Elisa, Lily and
Rooms to Ansu. Elisa and Ansu take anything about how the prototype was built.)*

---

## For the demo section (after the talk)

The demo is separate, but it should pay off what the slides promised. In order:

1. **Lily** (slide 13): call her from the Connect tab, and tap a topic chip.
2. **Duos** (slides 14 and 18): two phones on the hosted build. Pick Lily on one and Zari on
   the other. Show the private roles, open "Help me say it" on one phone only, tap "Say it
   again", and let the partner hear the character voice. End on the recap's XP and phrase.
3. **Rooms** (slide 15): unlock Super, set a level, and walk up to someone.
4. **Safety tab** (slide 16), if there's time.

## The screens update themselves

Every phone on the slides is a photograph of the prototype's latest push to
`codex/duos-render`. `npm run dev` checks GitHub first. If there's a newer commit, it pulls it,
builds it, makes a real call between two headless browsers, and reshoots all nine screens
before the deck opens (about a minute). Commit the new PNGs once they look right. Slide 25
shows the commit they came from. `npm run connect` does the same thing by hand, and
`PROTOTYPE_CHECK=0 npm run dev` skips the check.

---

## ⚠ Check before presenting

- **The AI claims on slide 24.** Each one should be true, and the person saying it should be able
  to back it up:
  - **Research:** the Nov 19 meeting was recorded with Granola, and its AI notes became the
    decisions in BRIEF.md.
  - **Engineering:** the live call lives on `codex/` branches. Elisa, confirm Codex wrote the voice
    filter and matching.
  - **Design:** Lily and Zari's portraits came from an image model, per the prototype's README.
  - **Marketing:** the booth mockup is AI-generated.
  - **Testing:** the robot test is `verification/browser-check.mjs` in the prototype.
  - **Story:** this deck was built with Claude Code.

  If the team used AI elsewhere (research synthesis, user interviews, the GTM doc, copy), add
  it here. Judges score this, so concrete examples help.
- **Lily the AI vs. Lily the character.** In the live call, "Lily" is a character voice a
  *person* picks. In the Lily feature, she's the AI. If a judge asks, the character set is
  Lily and Zari, and the AI partner is Lily.
- **"At launch" on slide 16** is a plan. The prototype's Safety tab describes all seven
  protections, but only the first four are built into the live call. Say "at launch" out loud.
- **Rooms' gate.** The prototype gates Rooms behind Super. The Nov 19 meeting also said rooms
  unlock after five one-on-one calls. If a judge asks, both apply.
- **The swear on slide 2.** Judges may include Duolingo staff. "f\*cking" on screen and unsaid out
  loud is the safer version. A clean fallback with the same rhythm: "Language learning kind of
  sucks." That's two strings in `src/slides/duo/story.tsx` (`Hook` and `TalksBack`). Decide as a
  team.
- **"It can be unsafe"** on slide 9 originally named adults following kids' accounts. It's cut
  to the general line until someone confirms it with a screenshot.
- **The 1,000-day streak** is a figure of speech, not a real user's data. If a teammate has a
  real long streak, use theirs.
- **The airport booth** on slide 21 is the team's AI-generated mockup, and it shows Duolingo's
  real logo and owl. Say it's a concept if anyone asks.
- **The targets on slide 23** are the team's goals, not Duolingo's data.
- **The phone screens say "Duolingo Connect"** (the home header) and "Character Chat" (the live
  call's header), the prototype's names, not "Duos". Once Elisa and Ansu rename them in the
  prototype and push, the next `npm run dev` reshoots the screens.
- **The Duolingo Café.** Hannah says Duolingo ran a real-life language café about ten years ago
  and shut it down. Find out why before the booths go on stage; a judge may know.
- **Time a full run** with the run sheet (`E`). The budget is 9:30. If you run over, cut slide 7
  (game) or 22 (launch) with the eye (top right).
