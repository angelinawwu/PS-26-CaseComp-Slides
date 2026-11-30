# Duolingo Duos: presentation script (v4, the story deck, ~10:25)

Read-along script for the **Story** deck (`npm run dev` → localhost:5196, then `D` or
`?deck=story`). The slides carry a line or two;
everything else is spoken from here. Same conventions as the svsd and DESMA 141 scripts.

**How to read this:**
- **[CLICK]** = press → once (a step on the same slide, or the next slide).
- **On the slide** = the only words the slide shows. If it isn't listed, it isn't on the slide.
- The **name** in each slide's heading is who speaks it. Whoever is speaking holds the clicker.
- **→ Name** = handoff. Pass the clicker, and the next speaker starts on the next slide.
- **(0:20)** = the time budget for that slide. The whole talk is budgeted at 10:25, which is
  25 seconds over 10 minutes: trim before presenting (see the last ⚠).
- ⚠ = check before presenting (list at the bottom).

**The shape:** start blunt, find the one moment Duolingo never practices (the freeze), back it
with evidence, and state the problem. Show why every option today is **missing a piece**:
it's **unsafe**, **unstructured**, or **empty**. Then answer each gap in turn: the product
answers unsafe and unstructured. Then Growth answers empty: only Duolingo has the crowd to fill the
room. It lays out a **three-step launch**, and each slide after it is one of those steps. Show how it's built and how AI
built it, make the **ask**, and close on the callback before the live demo.

**The demo is its own section, after this talk.** The slides don't drive the prototype. Each
feature gets one slide with a "Live in the demo" tag, and the talk names what to watch for.
The phones on the slides are photographs of the prototype's latest push (see "The screens
update themselves" below).

**How we're judged (1–5 each), and where it lands:**

| Criterion | Where |
| --- | --- |
| Value prop & insights | The freeze and the evidence (8–10), why a real person (13), the landscape (14), the edge (20), the channels (22–25) |
| MVP scope & feature execution | The features (15–17), built vs. at launch (18), each fear answered (19), the launch and targets (21, 26) |
| Technical fluency | Under the hood (27), how we built it in Cursor (28), the self-updating deck (29) |
| Pitch delivery | The story arc, the ask (30), the callback (31), and the live demo after |

## Who says what

Each of us takes the part we worked on.

| Speaker | Role | Slides | Their part | Time |
| --- | --- | --- | --- | --- |
| **Angelina** | Product design | 1–5, 18–19, 30–32 | The hook, safety and the call, the ask and close | ~2:15 |
| **Annabella** | Product growth | 6–7, 20–26 | What Duolingo gets right, then growth | ~3:05 |
| **Elisa** | Product management | 8–10, 27–29 | The freeze and the problem, then how it's built | ~2:30 |
| **Ansu** | Product management | 11–17 | The solution, the landscape, all three features | ~2:20 |

Elisa and Ansu built the prototype together: Ansu presents the features, and Elisa explains
how the live call works underneath.

The handoffs, in order: Angelina → Annabella (6) → Elisa (8) → Ansu (11) → Angelina (18) →
Annabella (20) → Elisa (27) → Angelina (30). Seven, down from ten.

---

## Hook · Angelina (1:00)

### 1 · Cover · Angelina (0:05)
**On the slide:** the cover (Duolingo Duos, the owl, Lily and a learner).

> Before we show you anything, we want to say something about language learning.

**[CLICK]** *(a hard cut: no page turn, the Duo colours are simply gone)*

### 2 · The hook (serious) · Angelina (0:10)
**On the slide:** "Language learning f\*cking sucks." Plain Helvetica, black on white.

> *(Let it sit for a beat. Don't read it out.)*
>
> Sorry. But everyone in this room has felt it.

**[CLICK]** *(the colour rises back up from below)*

### 3 · ¿Dónde está la biblioteca? · Angelina (0:15)
**On the slide:** a learner, saying "¿Dónde está la biblioteca?"
Step 2: four finished lesson nodes, "4 years of high school Spanish"

> Raise your hand if you took a language in school.

**[CLICK]** *(the four years tick in)*

> We can find the library. We just can't talk to anyone once we're there.

**[CLICK]**

### 4 · The streak · Angelina (0:15)
**On the slide:** Duo's flame, "1,000 day streak"
Step 2: "Still can't order a coffee."

> So we downloaded Duolingo. Some of us kept a streak going for years.

**[CLICK]**

> And still, put us in a café in Madrid and we freeze at the counter.

**[CLICK]**

### 5 · Who we are · Angelina (0:15)
**On the slide:** the four of us as Duolingo avatars, each with a role.

> Hi, we're Angelina, Annabella, Elisa and Ansu, and we've lived this. All four of us have
> tried to learn a language, most of us on Duolingo, but none of us came out of it able to
> hold a real conversation.

**→ Annabella** **[CLICK]** *(new unit: the page rises from below)*

---

## Problem · Annabella, then Elisa (1:30)

### 6 · What Duolingo gets right · Annabella (0:15)
**On the slide:** "What Duolingo gets right," "Whatever we add has to keep all three." Three
glyphs: Instant rewards, A reason to come back, The owl.

> The owl isn't the problem. Duolingo made people *want* to practice: XP right away, a
> streak to protect, a mascot people love. Whatever we add has to keep all three.

**[CLICK]**

### 7 · A great game · Annabella (0:15)
**On the slide:** "A great game." over a Duo word bank (Un · café · por · favor · leche · té)
Step 2: the tiles go grey, "…for a *different* skill."

> But most of that time goes into tapping word tiles.

**[CLICK]**

> It trains you to recognize a language, not to speak it.

**→ Elisa** **[CLICK]**

### 8 · The freeze · Elisa (0:20)
**On the slide:** a barista: "¡Buenas! ¿Qué te pongo?" Then, by itself, a giant "Uh", and the
dots one at a time.

> *(Let the dots finish.)* This is the moment that matters. A real person, at full speed,
> waiting for you. It's the one thing Duolingo never lets you practice.

**[CLICK]**

### 9 · Why nobody practices it · Elisa (0:20)
**On the slide:** "Talking to strangers is scary."
Step 2: the first line steps back; "Talking *badly* to strangers is scarier." Under it: "About
1 in 3 language learners has real language anxiety. (Horwitz, 2001)"

> So why not just find someone to talk to? Because you'd be putting your face and voice in
> front of a stranger, while you sound like a five-year-old.

**[CLICK]**

> And it's not just us. Research puts real language anxiety at about one in three learners. ⚠

**[CLICK]** *(drops in from above: the serious page)*

### 10 · The problem (serious) · Elisa (0:20)
**On the slide:** the problem statement.

> So here's our problem: real speaking skill, meaning natural conversation, slang and
> confidence, is hard to build without losing what makes Duolingo fun.
>
> What if you could practice the scary part, without the scary part?

**→ Ansu** **[CLICK]** *(the colour comes back for the Solution unit)*

---

## Solution · Ansu (1:10)

### 11 · Enter: Duolingo Duos · Ansu (0:05)
**On the slide:** "Enter" over "Duolingo *Duos*," "Practice the scary part, without the scary
part." Duo and a friend, singing a duet with roses.

> Enter Duolingo Duos: real speaking practice, inside the app you already open every day.

**[CLICK]**

### 12 · Talk with Lily or a real learner · Ansu (0:20)
**On the slide:** "Talk with Lily or a *real learner*," "Your avatar does the talking. Then,
when you're ready, a whole room." Two phones: the Duo Talk home screen, and a call with Lily.

> It's a new Duo Talk tab, right next to your lessons, and it's a
> ladder with three rungs: Lily, our AI, where nobody is listening; Duos, one real learner,
> behind an avatar; and Rooms, a whole group, when you're ready. You never show your face.

**[CLICK]**

### 13 · Why a real person · Ansu (0:20)
**On the slide:** Lily's tile, "Lily gets you talking." "Always there, but too agreeable to push
you."
Step 2: Lily's line steps back; a learner's tile, "People get you *fluent*." "Slang, humour, and
someone counting on you."

> Why not just an AI? Lily is a great warm-up, but she's too agreeable to push you.

**[CLICK]**

> A real person brings slang, humour, and someone counting on you to show up.

**[CLICK]**

### 14 · Everyone else is missing a piece · Ansu (0:25)
**On the slide:** "Everyone else is *missing a piece*." A grid with four needs: Real people · You
stay anonymous · Structured, like a lesson · Part of a daily habit. Rows: Exchange apps
(HelloTalk, Tandem), Paid tutors (italki, Preply), AI partners (Video Call with Lily, Speak).
Step 2: Duolingo Duos, all four ticked.

> So why hasn't anyone solved this? Exchange apps put your face and voice out with no
> structure. Tutors cost money and show your face. And AI partners, Duolingo's own Lily call
> included, have no person on the other end.

**[CLICK]**

> Every option is unsafe, unstructured, or empty. Duos is the first with all four, inside the
> app people already open every day.

**[CLICK]** *(Ansu keeps the clicker)*

---

## Product · Ansu, then Angelina (2:05)

*Each feature slide has a "Live in the demo" tag. Name the feature, say what to watch for in
the demo, and move on.*

### 15 · Warm up with Lily · Ansu (0:15)
**On the slide:** "Features · 1 of 3." "Warm up with *Lily*," "Nobody is listening yet." Always
available; Replies to pick when you're stuck; A branching script in the prototype; At launch:
Max's Video Call AI. The Lily call on a phone.

> Rung one is Lily. She's always on, and if you blank, you pick from replies she'd understand,
> in characters, pinyin and English. In our prototype she follows a branching script. At
> launch she runs on the Video Call AI Duolingo already ships in Max.

**[CLICK]**

### 16 · A real call, behind an avatar · Ansu (0:35)
**On the slide:** "Features · 2 of 3." "A real call, behind an *avatar*," "Duos matches you
with a real learner. Voice only." Three phones, one per click: "Your avatar, one shared goal,"
"Talk; only your changed voice is sent," "Earn XP, keep the phrases."

> Rung two is the heart of it: Duos, a live voice call with a real person. It unlocks after
> your first call with Lily. You show up as your avatar, in a voice you pick, and you both get
> one goal: make plans for Saturday.

**[CLICK]**

> You're matched, and your partner hears your changed voice, not you. You each know one detail
> the other doesn't, with phrases on screen if you need them.

**[CLICK]**

> Three minutes later: XP, and the phrases from the call to keep. In the demo, we'll make this call live,
> between two phones.

**[CLICK]**

### 17 · Rooms · Ansu (0:20)
**On the slide:** "Features · 3 of 3 · Super." "Rooms: walk into a *conversation*," "Walk up
to someone and you're talking." One on one, or a group; Matched by language and level; Help
others with what you know; A reason to go Super. The room setup and the living room.

> Rung three is Rooms, for Super. Set your language and level, walk around a living room, and
> walk up to someone. It's the last rung, and a reason to upgrade.

**→ Angelina** **[CLICK]**

### 18 · Safe by design · Angelina (0:25)
**On the slide:** "Product · Safety." "Safe by design," "The biggest barrier, so we built it
first." In the prototype: Avatars, never cameras; Voice disguised on your phone; Filter fails?
The call ends; No audio recorded. At launch (in grey): Age-verified pools; Personal info muted
live; One-tap report & block. The Safety screen on a phone.

> Ansu named three gaps. The first was unsafe, so we built safety first. Four protections
> already work: avatars only, a voice disguised on your own phone, a call that ends if the
> disguise fails, and no recording. Launch adds age-verified pools, live muting of personal
> info, and one-tap report and block.

**[CLICK]**

### 19 · Every fear, designed out · Angelina (0:30)
**On the slide:** "Product · The call." "Every fear, *designed out*." Four choices, one per
click, each with the fear it answers and a numbered pin on the live call screen: An avatar,
not a camera ("They'll see me."); Half the plan each ("I won't know what to say."); Help only
you can see ("I'll sound stupid."); Three minutes, then done ("I don't have time.").

> The second gap was structure. Every screen of the call answers a fear. "They'll see me":
> you're an avatar.

**[CLICK]**

> "I won't know what to say": you each hold half the plan, so you have to talk.

**[CLICK]**

> "I'll sound stupid": hints open only on your screen.

**[CLICK]**

> "I don't have time": three minutes, like a lesson. And it ends like one, with XP, so we keep
> all three things Annabella started with.
>
> That's the product. Annabella, how does it reach people?

**→ Annabella** **[CLICK]** *(new unit: Growth)*

---

## Growth · Annabella (2:35)

*(The growth unit follows the team's go-to-market doc, `Duolingo Product Marketing
Overview.pdf`. It opens on the problem growth has to solve, then the plan, and every slide
after that is one of the plan's steps. The story: follow one student, **you**, from a lesson
in your dorm to a semester in Madrid, the same café we opened on. Say "you" to the room, and
point at someone if it lands.)*

### 20 · Only Duolingo can fill the room · Annabella (0:25)
**On the slide:** "Growth · The edge." "Only Duolingo can *fill the room*," "Talking apps die
when nobody's online at your level." Three numbers, one per click: 64.9M learners, every day;
13.1M paying subscribers; Lily already talks. Source: Duolingo Q3 2026 shareholder letter.

> Here's what kills every talking app: you open it, ready to practice, and nobody at your
> level is there. An empty room. Duolingo doesn't have that problem: almost 65 million people
> open it every day.

**[CLICK]**

> Thirteen million already pay, and Rooms gives them one more reason to.

**[CLICK]**

> And Lily already talks. We're building on what Duolingo has, not starting from zero.

**[CLICK]**

### 21 · Launch in three steps · Annabella (0:25)
**On the slide:** "Growth · Launch." "Launch in three *steps*," "Meet learners right before
they need to speak." Duo's progress bar with three stops, filling one per click: In the app
(Beta: 30+ day streaks), At the airport (Launch week: booths open), All trip long (After
launch: partners).

> So how do we fill it? Picture one of you: a 60-day Spanish streak, and a semester in Madrid
> coming up. We meet you three times. First, in the app, where you already are.

**[CLICK]**

> Then at the airport, on your way there.

**[CLICK]**

> And then all trip long, until the café counter.

**[CLICK]**

### 22 · Ask right after a lesson · Annabella (0:20)
**On the slide:** "Step 1 · In the app." "Ask right after a *lesson*," "When the words are
fresh." Two perks: Early-caller badge (For the first to try it), 2× XP (On your first three
calls). Duo says "Now say it out loud!"

> Step one. It's 11pm, you finish your lesson, and instead of closing the app, Duo asks: want
> to say that out loud, to a real person? The words are fresh, so it's the easiest yes you'll
> ever give. The beta starts with people like you, on a 30-day streak, and you each bring a
> friend. Your first calls earn a badge and double XP, the things you already play for.

**[CLICK]**

### 23 · Duos booths at the airport · Annabella (0:20)
**On the slide:** "Step 2 · At the airport." "Duos booths at the *airport*," "Turn your layover
into a conversation." "~20 booths, all linked." The team's booth mockup.

> Step two. Launch week, you're at your gate with two hours to kill, and there's a bright
> green phone booth. Scan in, pick up, and you're talking to a learner at another airport.
> Twenty booths, all linked, so someone's always on the other end. And you're hours away from
> needing your Spanish for real.

**[CLICK]**

### 24 · Made to be shared · Annabella (0:20)
**On the slide:** "Step 2 · Online." "Made to be *shared*," "A first call is great to watch." A
creator's split screen: two learners, live. On the click: #SpeakYourStreak, #LearnBetterInDuos.

> Meanwhile, the people who can't get to an airport see it online. Travel and language
> creators film their first call, split screen: after years on Duolingo, can they actually
> talk?

**[CLICK]**

> Then everyone posts their own, under #SpeakYourStreak. The freeze, then the moment it
> clicks: that's a video you watch to the end.

**[CLICK]**

### 25 · Partners along the trip · Annabella (0:20)
**On the slide:** "Step 3 · All trip long." "Partners along the *trip*," "Each one reaches you
right before you need to speak." Duo's progress bar with four stops, one per click: Campus
(Before you go), Airlines (On the way), Tourism boards (When you land), Festivals (While
you're there).

> Step three: we stay with you all trip, through partners who already reach you. Before you
> go, your study abroad office.

**[CLICK]**

> On the way, your airline: the pre-flight email, the seatback screen.

**[CLICK]**

> When you land, Madrid's tourism board, with a speaking challenge for the city.

**[CLICK]**

> And while you're there, festivals and events. Each one finds you right before you need to
> speak, so we never have to go looking.

**[CLICK]**

### 26 · How we'd know it works · Annabella (0:25)
**On the slide:** one target per click. Activate: "7 days" to a first call. Retain: "3+" calls
in the first month. Learn: "½" the hints by your fifth call. Stay safe: "<1%" of calls
reported.

> So how would we know it worked, for you and everyone like you? You make a first call within
> a week,

**[CLICK]**

> three or more in your first month, kept going by conversation streaks,

**[CLICK]**

> by your fifth call you need half the hints, so you're really speaking on your own,

**[CLICK]**

> and fewer than one percent of calls get reported. Safety is a metric, not a promise.

**→ Elisa** **[CLICK]** *(new unit: Built with AI)*

---

## Built with AI · Elisa (1:30)

### 27 · Under the hood · Elisa (0:35)
**On the slide:** "Your real voice *never leaves your phone*." Your phone (Mic → voice filter)
→ "Encrypted audio, phone to phone" → Partner's phone (Hears your avatar, not you).
Step 2: Our server, "Only does matchmaking." Step 3: Watchdog, "Filter stops? The call ends."

> Here's how the live call works. Your mic goes through a voice filter that runs on your own
> phone, and only the filtered audio goes out, encrypted, phone to phone over WebRTC.

**[CLICK]**

> Our server only matches you and deals the roles. It never touches audio, so there's nothing
> to record.

**[CLICK]**

> And a watchdog checks the filter all the time. If it ever stops, the call ends. It never
> falls back to your real voice.

**[CLICK]**

### 28 · AI was our fifth teammate · Elisa (0:35)
**On the slide:** "AI was our *fifth teammate*." One tool per click, its screenshot on the
right: Engineering (Cursor), Design (our own design tool), Research (Granola), Art (Nano
Banana).

> We built all of that in Cursor, with its agent. ⚠ On day one, November 11th, we had two
> working prototypes. Then it wrote a robot test with 19 checks.

**[CLICK]**

> We didn't design in Figma. We built our own design tool inside the prototype, in Cursor:
> click anything, restyle it, and it saves to the code.

**[CLICK]**

> Granola took notes on every team call, so each one ended in decisions we could build from.

**[CLICK]**

> And Nano Banana made the booth you just saw.

**[CLICK]**

### 29 · This deck updates itself · Elisa (0:20)
**On the slide:** "This deck *updates itself*," "Every phone you saw today came from the
latest push." Duo's progress bar with four stops, one per click: Push, Build, Call, Shoot.
Under it, the prototype commit the screens were shot from.

> And this deck. When we push to the prototype,

**[CLICK]**

> the deck pulls it and builds it,

**[CLICK]**

> two robot browsers make a real Duos call,

**[CLICK]**

> and fresh screens land on these slides. *(Point at the commit line.)* That's the commit
> you're looking at.

**→ Angelina** **[CLICK]** *(new unit: Close)*

---

## Close · Angelina (0:35)

### 30 · The ask · Angelina (0:20)
**On the slide:** "The ask." "A six-week *beta*," "Spanish and Mandarin first, the way the
prototype runs." Who: 30+ day streaks, each brings a friend. What we need: Lily's AI and age
pools, both exist at Duolingo. Success: our three targets, or we rethink it.

> So here's our ask: a six-week beta. Learners on a 30-day streak, each bringing a friend.
> We need two things Duolingo already has: Lily's AI and age-verified pools. And if we don't
> hit our targets, we rethink it.

**[CLICK]**

### 31 · The callback · Angelina (0:10)
**On the slide:** the hook again, in its own Helvetica: "Language learning f\*cking sucks."
Step 2: a line strikes through "f\*cking sucks.", and Duo's green answers: "talks back."

> We started by saying language learning sucks.

**[CLICK]**

> With Duos, it finally talks back.

**[CLICK]**

### 32 · Thank you · Angelina (0:05)
**On the slide:** the owl, "¡Gracias!", "Thank you!", "Next: Duos, live."

> Thank you. Now let's make a real call.

*(Hand over to the demo. For Q&A, questions go to the part each of us presented: design and
safety to Angelina, growth and the market to Annabella, the problem, the architecture and AI to
Elisa, the features and competitors to Ansu.)*

---

## For the demo section (after the talk)

The demo is separate, but it should pay off what the slides promised. In order:

1. **Lily** (slide 15): call her from the Duo Talk tab, and pick a reply. Finishing her call
   unlocks the learner call.
2. **Duos** (slides 16, 19 and 27): two phones on the hosted build. Give them different avatars
   and voices under "Edit how you appear". Show the private detail ("Only you know"), the
   phrases on one phone only, tap "Say that again?", and let the partner hear the changed
   voice. End on the recap's XP and phrases.
3. **Rooms** (slide 17): unlock Super, set a level, and walk up to someone.
4. **Safety screen** (slide 18), from the Duo Talk page, if there's time.

**Have a backup.** A two-phone WebRTC call on venue Wi-Fi can fail (the prototype README
covers TURN). Record the full demo on the presentation phones beforehand, and agree on who
switches to the video and when (if the call hasn't connected in 20 seconds).

## The screens update themselves

Every phone on the slides is a photograph of the prototype's latest push to the branch in
`public/assets/connect/source.json` (now `codex/duos-render`). `npm run dev` checks GitHub
first. If there's a newer commit, it pulls it, builds it, makes a real call between two
headless browsers, and reshoots the screens before the deck opens (about a minute). Commit the
new PNGs once they look right, and check the pins on slide 19 still sit on the right parts of
the call screen. Slide 28 shows the commit they came from. `npm run connect` does the same
thing by hand, and `PROTOTYPE_CHECK=0 npm run dev` skips the check.

---

## ⚠ Check before presenting

- **The AI credits on slide 28.** We credit Cursor only, and the screenshot is cropped to
  Cursor's editor and agent panel (Grok). Everyone should tell the same story if asked how we
  built it. "Two working prototypes on day one" is Nov 11 in the git log (Character Chat and
  Ansu's MVP); the 19 checks are `verification/RESULTS.md`. The repos' commit history still
  shows other tools; a judge who opens GitHub could see it.
- **Lily is scripted.** The Lily call follows a branching script in the prototype (its README
  says so), and slide 15 says so too. In the live call, everyone is their own avatar, in a
  Bright, Warm or Deep voice (or their real one); Lily and Zari are no longer voices you pick.
- **The 1-in-3 figure on slide 9** is Horwitz (2001), *Language anxiety and achievement*,
  about foreign language anxiety in general, not speaking alone. Say "real language anxiety,"
  not "fear of speaking." A short survey of classmates (even 20 people) would make this beat
  ours; if we run one, put our number on the slide instead.
- **The numbers on slide 21** are from Duolingo's Q3 2026 shareholder letter (Nov 3, 2026):
  64.9M daily active users and 13.1M paid subscribers. Recheck if Q4 results land first.
- **The landscape on slide 14** is our read of each category. If a judge pushes back (for
  example, "HelloTalk has voice rooms"), the point is that none of them has all four.
- **"At launch" on slide 18** is a plan. The live call has the first four protections. Say "at
  launch" out loud.
- **Rooms' gate.** The prototype gates Rooms behind Super. The Nov 19 meeting also said rooms
  unlock after five one-on-one calls. If a judge asks, both apply.
- **The ask on slide 30** is ours to define. "Spanish and Mandarin" follows the prototype (the
  Lily call is Spanish, the Duos scenario is Mandarin). Change both together if the team picks
  other languages.
- **The swear on slide 2.** Judges may include Duolingo staff, and Pitch Delivery is a quarter
  of the score. "f\*cking" on screen and unsaid out loud is the safer version. A clean fallback
  with the same rhythm: "Language learning kind of sucks." That's two strings in
  `src/slides/duo/story.tsx` (`Hook` and `TalksBack`). Decide as a team.
- **The 1,000-day streak** is a figure of speech, not a real user's data. If a teammate has a
  real long streak, use theirs.
- **The airport booth** on slide 23 is the team's AI-generated mockup, and it shows Duolingo's
  real logo and owl. Say it's a concept if anyone asks.
- **The targets on slide 26** are the team's goals, not Duolingo's data. "Half the hints by
  call five" is ours: the prototype's "Help me say it" is what we'd count.
- **The Duolingo Café.** Hannah says Duolingo ran a real-life language café about ten years ago
  and shut it down. Find out why before the booths go on stage; a judge may know.
- **Time a full run** with the run sheet (`E`). The budget is 10:25, over the 10-minute limit.
  To get under: cut slide 7 (game), trim the landscape (14) to its last line, and keep the
  channel slides (22–25) to their first line each.
