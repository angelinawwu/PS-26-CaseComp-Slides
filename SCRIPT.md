# Duolingo Connect: presentation script (v1, the story deck)

Read-along script for the **Story** deck (`npm run dev` → localhost:5196, then `D` or
`?deck=story`). The slides carry a line or two;
everything else is spoken from here. Same conventions as the svsd and DESMA 141 scripts.

**How to read this:**
- **[CLICK]** = press → once (a step on the same slide, or the next slide).
- **On the slide** = the only words the slide shows. If it isn't listed, it isn't on the slide.
- **Speaker** is TBD throughout; fill it in from the run sheet (`E` in the deck).
- ⚠ = check before presenting (list at the bottom).

**The shape:** start blunt, make the room nod, give Duolingo its due, find the one moment it
never practices (the freeze), explain why nobody practices it (fear), then state the problem. The
product, demo and growth slides are shared with the Original deck. The team comes at the close,
and the last line answers the first.

---

## Opening · ~1:45

### 1 · Cover · 0:00
**On the slide:** the cover (Duolingo Connect, the owl, Lily and a learner).

> Hi, we're [team]. Before we show you anything, we want to say something about language learning.

**[CLICK]** *(a hard cut: no page turn, the Duo colours are simply gone)*

### 2 · The hook (serious) · 0:05
**On the slide:** "Language learning f\*cking sucks." Plain Helvetica, black on white.

> *(Let it sit for a beat. Don't read it out.)*
>
> Sorry. But everyone in this room has felt it.

**[CLICK]** *(the colour rises back up from below)*

### 3 · ¿Dónde está la biblioteca? · 0:15
**On the slide:** a learner, saying "¿Dónde está la biblioteca?"
Step 2: four finished lesson nodes, "4 years of high school Spanish"

> Raise your hand if you took a language in school.

**[CLICK]** *(the four years tick in)*

> Most of us got about one sentence out of it. We can find the library. We just can't talk to
> anyone once we're there.

**[CLICK]**

### 4 · The streak · 0:25
**On the slide:** Duo's flame, "1,000 day streak"
Step 2: "Still can't order a coffee."

> So we got smarter about it. We downloaded Duolingo. Some of us kept a streak going for years.

**[CLICK]**

> And still, put us in a café in Madrid and we freeze at the counter.

**[CLICK]** *(new unit: the page rises from below)*

### 5 · What Duolingo gets right · 0:40 *(shared slide, `keep`)*
**On the slide:** "What Duolingo gets right": instant rewards, a clear reason to come back, the owl.

> To be clear, the owl isn't the problem. Duolingo did what no textbook ever did: it made people
> *want* to practice, every day, for free. We don't want to lose any of that.

**[CLICK]**

### 6 · A great game · 0:50
**On the slide:** "A great game." over a Duo word bank (Un · café · por · favor · leche · té)
Step 2: the tiles go grey, "…for a *different* skill."

> But a lot of that time goes into tapping word tiles, matching pairs and keeping the streak alive.

**[CLICK]**

> The lessons train you to recognize a language, not to speak it.

**[CLICK]**

### 7 · The freeze · 1:00
**On the slide:** a barista: "¡Buenas! ¿Qué te pongo?" Then, by itself, a giant "Uh", and the
dots one at a time.

> *(Let the dots finish.)* This is the moment that matters. A real person talks to you at full
> speed, in slang you've never seen, and they're waiting for you to answer. That's what every
> learner is working toward, and it's the one thing Duolingo never lets you practice.

*(The answer he's waiting for is "Me pones un café, porfa." That's the slang Connect's topic
suggestions teach. If the demo shows it, call back to this slide.)*

**[CLICK]**

### 8 · Elisa's tones (optional) · 1:10
**On the slide:** "mā · má · mǎ · mà"
Step 2: Duo's green banner slides up: "Excellent!"
Step 3: a family member: "啊？"

> *(Elisa, in her own words: the speech recognition passed her on tones that real Chinese speakers
> didn't understand. Replace this with what actually happened, or set the slide aside in the cut.)*
> ⚠

**[CLICK]** *(banner)* **[CLICK]** *(family)* **[CLICK]**

### 9 · Why nobody practices it · 1:20
**On the slide:** "Talking to strangers is scary."
Step 2: the first line steps back; "Talking *badly* to strangers is scarier."

> So why not just go find someone to talk to? Apps like HelloTalk exist. But you're putting your face
> and your voice in front of a stranger, while you sound like a five-year-old.

**[CLICK]**

> And it can be unsafe. On Duolingo today, adults can follow accounts that belong to kids. ⚠ So
> most learners never get past the "uh."

**[CLICK]** *(drops in from above: the serious page)*

### 10 · The problem (serious) · 1:35 *(shared slide, `problem`)*
**On the slide:** the problem statement.

> So here's the problem we set out to solve: real speaking skill, meaning natural conversation,
> slang and confidence, is hard to build without losing what makes Duolingo fun.
>
> What if you could practice the scary part, without the scary part?

**[CLICK]** *(the colour comes back for the Solution unit)*

---

## Product, demo, growth · slides 11–16 *(shared with the Original deck)*

Solution (11), How a call works (12), Safe by design (13), Live demo (14), Growth (15) and
Measure (16). Their script is still to be written; the slides and the run sheet have the
content.

---

## Close

### 17 · Who we are *(shared slide, `team`; its unit label reads "Close" in this deck)*
> That's us. [Names and one line each.]

**[CLICK]**

### 18 · The callback
**On the slide:** the hook again, in its own Helvetica: "Language learning f\*cking sucks."
Step 2: a line strikes through "f\*cking sucks.", and Duo's green answers: "talks back."

> We started by saying language learning sucks.

**[CLICK]**

> It doesn't have to. With Connect, language learning finally talks back.

**[CLICK]**

### 19 · Thank you *(shared slide, `ending`)*
> Thank you. We'd love your questions.

---

## ⚠ Check before presenting

- **The swear on slide 2.** Judges may include Duolingo staff. "f\*cking" on screen and unsaid out
  loud is the safer version. A clean fallback with the same rhythm: "Language learning kind of
  sucks." That's two strings in `src/slides/duo/story.tsx` (`Hook` and `TalksBack`). Decide as a
  team.
- **"Adults can follow kids' accounts"** comes from the team's pain-point list. Confirm it still
  happens on current Duolingo, with a screenshot, before saying it on stage.
- **The 1,000-day streak** is a figure of speech, not a real user's data. If anyone asks, say so.
  If a teammate has a real long streak, use theirs. It lands harder.
- **Elisa's slide** (8) is a placeholder and carries a yellow "Elisa to confirm" sticker. Use her
  real story and remove the sticker, or set the slide aside in the cut (the eye, top right).
- **"18–24-year-olds are 31% of users"** (Ansu's framing) isn't in the deck because it has no
  source. It would fit on slide 9 once it's sourced.
- **The freeze plays for about 2.5 seconds** after the page lands. Wait for the last dot before
  speaking.
