# Brief

This is the team's research, gathered in one place so the slides can follow it.

## Problem statement

> It is difficult to foster real language learning that encompasses natural speaking, slang, and
> conversational skill while maintaining the engaging, flashy interface and user experience of
> Duolingo.

The slide version (the "problem" slide) is: *Real speaking skill — natural conversation, slang,
confidence — is hard to build without losing what makes Duolingo fun.*

## Solution: Duolingo Duos (first built as "Duolingo Connect")

*Real speaking practice, without the fear of talking to strangers.* The current prototype is
Elisa and Ansu's `codex/duos-render` branch of `Duolingo-PS-2026-CaseComp`. It joins Ansu's
Connect app to the live Character Chat call. The slides photograph its latest push
(README, "The prototype").

**What the current build does** (Nov 30), three ways in from the Duo Talk tab:

- **Call Lily** (AI): a branching, scripted call at a boba shop. You pick from replies shown
  in characters, pinyin and English, and can ask her to say it slower. Finishing a Lily call
  unlocks the learner call.
- **Duos** (a real person): a live, voice-only WebRTC call between two phones, unlocked by a
  Lily call. You appear as your own avatar (ten to pick from) in a Bright, Warm or Deep voice,
  or your real one. Your voice is pitch-shifted on your own device, and only the filtered
  audio is sent. If the filter stops, the call ends and the mic is released. Each person gets
  one private detail in a shared Mandarin scenario ("Make plans for Saturday": one has to be
  home by 8, the other can only meet after 7). Phrases show on your screen only, and "Say that
  again?" asks your partner to repeat. The round is three minutes and ends with XP, the
  phrases from the call to save, a thumbs up or down, and a Report button (not wired up yet).
  The server records no audio. A passcode page guards the hosted demo.
- **Rooms** (Super): a paywall and a profile (language, level, what you can help with), then a
  walkable living room where you join one-on-one or group conversations with simulated
  learners.

Age-verified pools, live personal-info muting and report/block are in the Safety tab's
description, and the earlier simulated peer call demoed the muting. The live call doesn't have
them yet, so the deck labels them "at launch".

The rest of this section describes the earlier simulated build (`Ansu's MVP`), which the
Original deck still shows:

- **Open Duos** and pick **Lily (AI)**, who is always available and offers low-pressure practice
  with real slang at natural speed. Or pick **a real learner**, matched with a learner or native
  speaker.
- **Your avatar speaks for you.** Your face is hidden by default.
- **Your voice, your call.** Use your real voice or a synthetic one (Bright, Warm or Deep), and
  switch anytime, even mid-call.
- **Duo Guardian** (safe by design): age-verified matching in separate adult, teen and kid pools;
  face hidden by default; a personal-info filter that mutes phone numbers, addresses and social
  handles in real time; and one-tap report and block.
- **During a call**, topic suggestions push local slang (for example, "me pones… porfa" instead of
  "quisiera"). Afterward, a recap shows time, turns and new phrases, with a rating and report
  button.
- **Courses**: Spanish, Japanese and Chinese, with partners Maya, Mateo, Diego, Kenji, Sora and Lin.

Ansu's framing of the problem: *"Scripted drills don't build conversational fluency, and learners
have no safe way to practice with real people. 18–24-year-olds are Duolingo's largest group (31%),
and the most likely to want live practice."* That stat needs a source before it goes on a slide.

The earlier MVP, **Character Chat** (the root of `Duolingo-PS-2026-CaseComp`), is a real two-device
WebRTC call with pitch-shifted Lily and Zari voices. It's useful as proof that the voice disguise
works on a real call.

## Pain points

- Duolingo tries to do too much. It should specialize in one area, or keep the original route
  available.
- Speech recognition doesn't pick up words well.
- It's mainly practice, with no teaching.
- It puts entertainment ahead of learning.
- There's no sign language.
- Users can follow minors (5-year-olds).
- Personal experiences:
  - Chinese (Elisa): tones.
  - Japanese (Ansu): TBD.
- Competitor: HelloTalk.

## What to keep (entertainment, Annabella)

- Immediate gratification and rewards for doing lessons.
- A very clear reward system, which motivates people to solve language literacy.
- The mascot.
- Getting people back after they lose a streak.

## Solution ideas on the table

- Connecting people through avatars, by call or text, possibly with Roblox-style voice chat.
- Using call data (with consent) to improve the overall experience and education.
- Only active users, past a certain level of experience.
- Segmenting by age and by skill score: an internal Elo, possibly displayed.
- Gamifying it.

## Slide ideas

- "It's like a pretty-looking trash." Make the slides Duolingo-themed, then remove the theme at
  the moment we get serious, to show a stark difference. This is the `serious` slide flag.
- (Uno)lingo: uses the elimination of branches as an example of prioritizing the game over
  learning.

## Evidence on the slides

Sources for the numbers and claims the story deck now makes:

- **64.9M daily active users, 13.1M paid subscribers** (Edge slide): Duolingo's Q3 2026
  shareholder letter, Nov 3, 2026 ([SEC filing](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm)).
- **Video Call with Lily** (Landscape, Lily, Edge, Ask): Duolingo's AI speaking feature in Max,
  on iOS and Android ([Duolingo blog](https://blog.duolingo.com/video-call)). Duos' Lily call
  is scripted in the prototype and would run on it at launch.
- **About 1 in 3 learners has foreign language anxiety** (Fear slide): Horwitz, E. K. (2001),
  "Language anxiety and achievement," *Annual Review of Applied Linguistics* 21. It's about
  language anxiety in general, not speaking alone.
- **The prototype's architecture** (Under the hood): `public/app.js` (AudioWorklet filter,
  WebRTC), `public/voice.js` (the pitch shift), `server.js` (matching, STUN/TURN, passcode),
  `verification/RESULTS.md` (19 automated checks).
- **AI tools** (AI slide): the deck credits Cursor and its agent for the prototype and the
  design tool; the screenshot is the prototype open in Cursor with Grok.

## Go-to-market (the team's GTM doc)

From `Duolingo Product Marketing Overview.pdf`. The growth unit (slides 18–20 in the story deck)
follows it.

- **Audience:** active Duolingo learners with a foundation and no speaking practice first;
  then international travellers, work trips and students preparing to study abroad.
- **Pain points:** knowing words on screen but not in real time, speaking anxiety, and streaks
  that feel like chores.
- **Pillars:** Speak your streak; Safety first (vetted accounts, age guardrails); From the app to
  the airport. Against HelloTalk (no structure) and Duolingo's AI chat (no human nuance), Duos
  fits into the daily routine and matches by level and interests.
- **Channels:** airport booths (the team's mockup is `public/assets/growth/booth.jpg`); in-app
  nudges after a lesson or AI chat, early-user badges and double XP on the first three calls;
  creator challenges and #SpeakYourStreak UGC; airlines, study-abroad programs, universities,
  tourism boards and cultural festivals.
- **Launch:** pre-launch teasers and a 30+ day-streak beta with friend invites; launch week
  with an in-app countdown, booths livestreamed by creators and a "you know X words" push;
  after launch, conversation streaks, weekly quests, friend challenges and more airlines.
- **KPIs:** opt-in, invites and reach; first call within 7 days, match under 30 s, 3–5 minute
  calls rated 4+ by both; 3+ calls in 30 days, a 30-day retention lift, and under 1% of
  sessions reported or blocked.

## Decisions from the Nov 19 meeting

From the team's [Granola notes](https://notes.granola.ai/d/0dff7451-ef54-4af1-a285-2fadac90deaf).

- **Name:** Duolingo Duos. Slogan candidates: "Learn better in Duos", "Speak your streak", and
  "You learned the words, now use them".
- **Scope:** one-on-one calls only. Group rooms are intimidating at first, so they're a next
  step, unlocked after 5 one-on-one chats. A "dynamic duo" mode could let you challenge a friend
  to a conversation. Age limits must stay clear and enforced there too.
- **Value proposition:** personal growth, practice, and human-to-human connection, with safety
  as the number-one priority. Show we know the risks and how each one is mitigated.
- **Why a real person beats AI** (a question the judges raised): slang, humour and the culture
  behind a language; different people with different speech habits; social accountability; AI
  is too agreeable to challenge you.
- **Launch (go-to-market):** green Duos call booths in international airports, with the owl on
  top. The screen runs the Duos call UI. Without an account, you design a character; with one,
  you scan a QR code and earn XP. The booths connect to each other online (about 20
  worldwide), so there's no empty-booth problem. You pick the country or language you're
  practising, and the booth ends by pointing you to the app. Inspiration: the city-to-city
  "portal" installations.
- **Secondary channels:** study-abroad pop-ups on campuses, zoned by destination (Shreya's
  idea); cultural clubs and language-exchange nights; airline pre-flight emails; travel
  influencers; and micro-influencer TikToks at the booths before launch. The audience is
  travellers in general (families, business travellers, younger learners), not just college
  students.

**Still open (team to-dos from the meeting):**

- A few research slides on the team's process. The judges' Google Form questions show what
  they're looking for.
- Why Duolingo shut down its real-life café (Hannah flagged it, about ten years ago).
- The app working in a phone format on two devices, tested before the live demo.
