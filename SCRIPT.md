# Duolingo Duos: presentation script (v4, the story deck, ~10:25)

Read-along script for the **Story** deck (`npm run dev` → localhost:5196, then `D` or
`?deck=story`). The slides carry a line or two;
everything else is spoken from here. Same conventions as the svsd and DESMA 141 scripts.

**How to read this:**
- **[CLICK]** = press → once (a step on the same slide, or the next slide).
- **On the slide** = the only words the slide shows. If it isn't listed, it isn't on the slide.
  (Content slides also carry their chapter, small in the bottom-left corner: Problem, Growth…)
- The **name** in each slide's heading is who speaks it. Whoever is speaking holds the clicker.
- **→ Name** = handoff. Pass the clicker, and the next speaker starts on the next slide.
- **(0:20)** = the time budget for that slide. The whole talk is budgeted at 10:25, which is
  25 seconds over 10 minutes: trim before presenting (see the last ⚠).
- ⚠ = check before presenting (list at the bottom).

**The shape:** start blunt, find the one moment Duolingo never practices (the freeze), back it
with evidence, and state the problem. Show why every option today is **missing a piece**:
it's **unsafe**, **unstructured**, or **empty**. Then answer each gap in turn: the product
answers unsafe and unstructured. Then Growth answers empty: Duolingo already has the crowd. It lays out a **three-step launch**, and each slide after it is one of those steps. Show how it's built and how AI
built it, make the **ask**, and close on the callback before the live demo.

**The demo is its own section, after this talk.** The slides don't drive the prototype. Each
feature gets one slide, and the talk names what to watch for in the demo.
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
drawings: Instant rewards (friends and chests), A reason to come back (the torchbearer),
The owl (Duo).

> The owl isn't the problem. Duolingo made people *want* to practice: it gave you instant gratification with XP, a
> streak to protect and keep you coming back, and a mascot people love. Whatever we add has to keep all three.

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
> three-step process: first, Lily, our AI, available anytime; then, Duos, with one real learner
> behind an avatar; and finally, Rooms, chatting with a whole group, when you're ready. You never show your face.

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

> Every option is unsafe, unstructured, or empty. Duos is the first with all four criteria, inside the
> app people already open every day.

**[CLICK]** *(Ansu keeps the clicker)*

---

## Product · Ansu, then Angelina (2:05)

*One slide per feature. Name the feature, say what to watch for in the demo, and move on.*

### 15 · Warm up with Lily · Ansu (0:15)
**On the slide:** "Features · 1 of 3." "Warm up with *Lily*," "Nobody is listening yet." Always
available; Replies to pick when you're stuck; A branching script in the prototype; At launch:
Super's Video Call AI. The Lily call on a phone.

> Step one is Lily. She's always on, and if you blank, you pick from replies she'd understand,
> in characters, pinyin and English. In our prototype she follows a branching script. At
> launch she runs on the Video Call AI Duolingo already ships in Duolingo Super.

**[CLICK]**

### 16 · A real call, behind an avatar · Ansu (0:35)
**On the slide:** "Features · 2 of 3." "A real call, behind an *avatar*," "Duos matches you
with a real learner. Voice only." Three phones, one per click: "Your avatar, one shared goal,"
"Talk; only your changed voice is sent," "Earn XP, keep the phrases."

> Step two is the heart of it: Duos, a live voice call with a real person. It unlocks after
> your first call with Lily. You show up as your avatar, in a voice you pick, and you both get
> one goal. For example, "make plans for Saturday."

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

> Step three is Rooms, for Super Plan users. Set your language and level, walk around a living room, and
> walk up to someone. It's the last step, and a reason to upgrade.

**→ Angelina** **[CLICK]**

### 18 · Safe by design · Angelina (0:25)
**On the slide:** "Safe by design," "The biggest barrier, so we built it
first." In the prototype: Avatars, never cameras; Voice disguised on your phone; Filter fails?
The call ends; No audio recorded. At launch (in grey): Age-verified pools; Personal info muted
live; One-tap report & block. The Safety screen on a phone.

> Ansu named three gaps within existing apps: unsafe, unstructured, and empty. To address the first, we built safety first. Four protections
> already work: avatars only, a voice disguised on your own phone, a call that ends if the
> disguise fails, and no recording. Launch adds age-verified pools, live muting of personal
> info, and one-tap report and block.

**[CLICK]**

### 19 · Every fear, designed out · Angelina (0:30)
**On the slide:** "Every fear, *designed out*." Four choices, one per
click, each with the fear it answers and a numbered pin on the live call screen: An avatar,
not a camera ("They'll see me."); Half the plan each ("I won't know what to say."); Help only
you can see ("I'll sound stupid."); Three minutes, then done ("I don't have time.").

> The second gap was structure. Every screen of the call answers a fear. Scared of showing your face?
> You only speak through an avatar.

**[CLICK]**

> Scared of not knowing what to say?
> Each speaker holds details of half of the conversation, so you have to talk.

**[CLICK]**

> Scared of sounding stupid?
> Hints are shown, only visible on your screen.

**[CLICK]**

> Scared of not having time?
> Each call is three minutes, like a lesson. And it ends like one, with XP, so it keeps
> the interactive, learning feel.
>
> So that's the product. Annabella, how does it reach people?

**→ Annabella** **[CLICK]** *(new unit: Growth)*

---

## Growth · Annabella (2:35)

*(The growth unit follows the team's go-to-market doc, `Duolingo Product Marketing
Overview.pdf`. It opens on why Duolingo can win this, then the three-step plan, then one slide
per step. Each step's slide says "Step N" in its kicker, so the room can follow the map.)*

### 20 · Duolingo already has the crowd · Annabella (0:25)
**On the slide:** "Duolingo already has the *crowd*," "A talking app
only works if someone's there to talk to." Three numbers, one per click: 64.9M people learn
every day (Someone at your level is always online); 13.1M already pay (Rooms gives them one
more reason to); Lily already talks (Duolingo's AI can already hold a call). Source: Duolingo
Q3 2026 shareholder letter.

> Every app for practicing conversation has the same problem: you open it, and there's nobody
> at your level to talk to. Duolingo doesn't have that problem. Almost 65 million people use it
> every day.

**[CLICK]**

> Thirteen million already pay for it, and the Rooms feature gives them one more reason to keep paying.

**[CLICK]**

> And Duolingo's AI, Lily, can already hold a voice call. We're building on what's there.

**[CLICK]**

### 21 · Launch in three steps · Annabella (0:25)
**On the slide:** "Launch in three *steps*," "Meet learners right before
they need to speak." Duo's progress bar with three stops, filling one per click: In the app
(Duo invites you after a lesson), At the airport (Call booths, filmed and shared), Through
partners (Schools, airlines, cities).

> Here's how people find Duos, in three steps. First: inside the app, starting with a beta for
> people on a 30-day streak.

**[CLICK]**

> Second: launch week, at the airport, we'll execute guerilla marketing with call booths that people can film and share.

**[CLICK]**

> Third: after launch, we connect with our partners, who will reach people before, during, and after their travels.

**[CLICK]**

### 22 · Duo invites you after a lesson · Annabella (0:20)
**On the slide:** "Step 1 · In the app." "Duo invites you after a *lesson*," "To a real call,
while the words are fresh." Two perks: A badge (For your first call), Double XP (On your first
three calls). Duo says "Now say it out loud!"

> Step one. When you finish a lesson, Duo invites you to a real call, while the words are still
> fresh. These are people already in the app, so reaching them is easy. To get over that initial anxiety,
> we offer a badge for your first call, and double XP on your first three.

**[CLICK]**

### 23 · Duos booths at the airport · Annabella (0:20)
**On the slide:** "Step 2 · At the airport." "Duos booths at the *airport*," "Pick up the
phone, talk to a learner at another airport." "~20 booths, all linked." The team's booth
mockup.

> Step two. We'll set up bright green phone booths in airports in high-traffic areas.
> You scan in, pick up, and you're talking to a
> learner in a booth at another airport. About twenty booths all over the world, all linked, so someone's always
> on the other end. Why airports? Travellers have time to kill, and they're about to need the language.

**[CLICK]**

### 24 · Creators film their first call · Annabella (0:20)
**On the slide:** "Step 2 · Online." "Creators film their *first call*," "Then everyone posts
their own." A creator's split screen: two learners, live. On the click: #SpeakYourStreak.

> A bright green phone booth in an airport is something people film. So at launch, we partner with
> travel vloggers and language creators to film their first Duos call: after years of Duolingo, can they
> actually talk?

**[CLICK]**

> Then everyone posts their own, under #SpeakYourStreak. A first call is fun to watch: the
> freeze, then the moment it works.

**[CLICK]**

### 25 · Partners who reach travelers · Annabella (0:20)
**On the slide:** "Step 3 · Through partners." "Partners who reach *travelers*," "Each one
reaches people right before they need to speak." Duo's progress bar with four stops, one per
click: Study abroad (Before you go), Airlines (On the way), Tourism boards (When you land),
Festivals (While you're there).

> Step three of the rollout: our partners, throughout your travels. Before you go: we partnered with study abroad offices to promote Duos calls before departure.

**[CLICK]**

> On the way: airlines, in the pre-flight email and the seatback screen.

**[CLICK]**

> When you land: tourism boards, with a speaking challenge for their city.

**[CLICK]**

> And while you're there: festivals and events. They already reach these people, so we don't
> have to.

**[CLICK]**

### 26 · How we'd know it works · Annabella (0:25)
**On the slide:** one target per click. They try it: "7 days" from sign-up to a first call.
They come back: "3+" calls in the first month. They improve: "50%" fewer hints by the fifth
call. It's safe: "<1%" of calls reported.

> So how would we know it works? First, people need to try it, so we want new users making
> their first call within seven days of signing up.

**[CLICK]**

> Second, they need to come back. We're aiming for three or more calls in each learner's first
> month.

**[CLICK]**

> Third, they need to improve. By their fifth call, learners should be using half as many
> hints, which means they're speaking on their own.

**[CLICK]**

> And finally, it has to be safe. We want fewer than one percent of calls reported, because
> safety should be a number we track, not just a promise.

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
pools, both exist at Duolingo. Success: our four targets, or we rethink it.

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
`src/assets/connect/source.json` (now `codex/duos-render`). `npm run dev` checks GitHub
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
