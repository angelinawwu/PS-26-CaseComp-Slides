import type { ComponentType } from 'react'
import {
  Agenda,
  Channels,
  Booths,
  Cover,
  Demo,
  Ending,
  Heard,
  How,
  Keep,
  Launch,
  Measure,
  Next,
  Position,
  Problem,
  Safety,
  Solution,
  Team,
  Why,
  stubs,
} from './duo/slides'
import { Biblioteca, Fear, Freeze, Game, Hook, Streak, TalksBack } from './duo/story'
import { AiLoop, AiTeam, FeatureDuos, FeatureLily, FeatureRooms, SafeByDesign, Stakes, UnderTheHood } from './duo/product'
import { Ask, Edge, Landscape } from './duo/market'
import { InApp, Partners, Social } from './duo/growth'
import { DECK_NAME, type DeckName } from '../deck/whichDeck'

export type SlideDef = {
  id: string
  title: string
  /**
   * The deck drops the Duo costume: plain type, no colour, no owl. For the
   * moment the talk gets serious (the problem statement), so the contrast with
   * every slide around it does the work. Turns into one come down from above.
   */
  serious?: boolean
  /** Something on the slide takes clicks anywhere, so the edges don't turn the page. (The live demo's phone sits clear of them.) */
  handsOn?: boolean
  Component: ComponentType
}

/**
 * Deck order. A stepped slide counts as one entry. Chapters (deck/chapters.ts)
 * are slices of this list, so a new slide goes in here and nowhere else.
 */
const pitch: SlideDef[] = [
  { id: 'cover', title: 'Duolingo Duos', Component: Cover },
  { id: 'team', title: 'Who we are', Component: Team },
  { id: 'agenda', title: 'Today’s lesson', Component: Agenda },

  { id: 'heard', title: 'What learners told us', Component: Heard },
  { id: 'keep', title: 'What Duolingo gets right', Component: Keep },
  { id: 'unolingo', title: '(Uno)lingo', Component: stubs.Unolingo },
  { id: 'problem', title: 'The problem', serious: true, Component: Problem },

  { id: 'solution', title: 'Talk with Lily or a real learner', Component: Solution },
  { id: 'why', title: 'Why a real person', Component: Why },
  { id: 'how', title: 'How a call works', Component: How },
  { id: 'safety', title: 'Safe by design', Component: Safety },

  { id: 'demo', title: 'Live demo', Component: Demo },

  { id: 'position', title: 'Who it’s for', Component: Position },
  { id: 'growth', title: 'Duos booths at the airport', Component: Booths },
  { id: 'channels', title: 'Then, wherever travellers are', Component: Channels },
  { id: 'launch', title: 'Launch in three phases', Component: Launch },
  { id: 'measure', title: 'How we’d know it works', Component: Measure },
  { id: 'next', title: 'One on one first, then groups', Component: Next },

  { id: 'ending', title: 'Thank you', Component: Ending },
]

/**
 * The story cut (SCRIPT.md): opens on the hook, earns the problem statement,
 * and closes on a callback to the first line. Slides it shares with the pitch
 * keep their ids, so they keep their notes too.
 */
const story: SlideDef[] = [
  { id: 'cover', title: 'Duolingo Duos', Component: Cover },
  { id: 'hook', title: 'Language learning sucks', serious: true, Component: Hook },
  { id: 'team', title: 'Who we are', Component: Team },
  { id: 'biblioteca', title: '¿Dónde está la biblioteca?', Component: Biblioteca },
  { id: 'streak', title: 'A 1,000-day streak', Component: Streak },

  { id: 'keep', title: 'What Duolingo gets right', Component: Keep },
  { id: 'game', title: 'A great game, for a different skill', Component: Game },
  { id: 'freeze', title: 'Uh…', Component: Freeze },
  { id: 'fear', title: 'Talking to strangers is scary', Component: Fear },
  { id: 'problem', title: 'The problem', serious: true, Component: Problem },

  { id: 'solution', title: 'Talk with Lily or a real learner', Component: Solution },
  { id: 'why', title: 'Why a real person', Component: Why },
  { id: 'landscape', title: 'Everyone else is missing a piece', Component: Landscape },

  // The live demo follows the talk, so the product goes feature by feature here.
  { id: 'f-lily', title: 'Warm up with Lily', Component: FeatureLily },
  { id: 'f-duos', title: 'A real call, behind an avatar', Component: FeatureDuos },
  { id: 'f-rooms', title: 'Rooms: walk into a conversation', Component: FeatureRooms },
  { id: 'safe', title: 'Safe by design', Component: SafeByDesign },
  { id: 'stakes', title: 'Every fear, designed out', Component: Stakes },

  { id: 'launch', title: 'Launch in three phases', Component: Launch },
  { id: 'edge', title: 'Only Duolingo can fill the room', Component: Edge },
  { id: 'in-app', title: 'Ask right after a lesson', Component: InApp },
  { id: 'growth', title: 'Duos booths at the airport', Component: Booths },
  { id: 'social', title: 'Made to be shared', Component: Social },
  { id: 'partners', title: 'Partners along the trip', Component: Partners },
  { id: 'measure', title: 'How we’d know it works', Component: Measure },

  { id: 'hood', title: 'Your real voice never leaves your phone', Component: UnderTheHood },
  { id: 'ai-team', title: 'AI was our fifth teammate', Component: AiTeam },
  { id: 'ai-loop', title: 'This deck updates itself', Component: AiLoop },

  { id: 'ask', title: 'A six-week beta', Component: Ask },
  { id: 'talks-back', title: 'Language learning talks back', Component: TalksBack },
  { id: 'ending', title: 'Thank you', Component: Ending },
]

export const decks: Record<DeckName, SlideDef[]> = { pitch, story }

/** The running order on stage (deck/whichDeck.ts). */
export const slides: SlideDef[] = decks[DECK_NAME]

/** The slide after `id` in deck order, or null at the end. */
export function nextOf(id: string): string | null {
  const i = slides.findIndex((slide) => slide.id === id)
  return i < 0 ? null : (slides[i + 1]?.id ?? null)
}
