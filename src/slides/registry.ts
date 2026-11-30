import type { ComponentType } from 'react'
import {
  Booths,
  Cover,
  Ending,
  Keep,
  Launch,
  Measure,
  Problem,
  Solution,
  Team,
  Why,
} from './duo/slides'
import { Biblioteca, Enter, Fear, Freeze, Game, Hook, Streak, TalksBack } from './duo/story'
import { AiLoop, AiTeam, FeatureDuos, FeatureLily, FeatureRooms, SafeByDesign, Stakes, UnderTheHood } from './duo/product'
import { Ask, Edge, Landscape } from './duo/market'
import { InApp, Partners, Social } from './duo/growth'

export type SlideDef = {
  id: string
  title: string
  /**
   * The deck drops the Duo costume: plain type, no colour, no owl. For the
   * moment the talk gets serious (the problem statement), so the contrast with
   * every slide around it does the work. Turns into one come down from above.
   */
  serious?: boolean
  /** A story beat (or the cover): it stands alone, so it carries no chapter tag. */
  bare?: boolean
  /** Something on the slide takes clicks anywhere, so the edges don't turn the page. (The live demo's phone sits clear of them.) */
  handsOn?: boolean
  Component: ComponentType
}

/**
 * Deck order (SCRIPT.md): opens on the hook, earns the problem statement, and
 * closes on a callback to the first line. A stepped slide counts as one entry.
 * Chapters (deck/chapters.ts) are slices of this list, so a new slide goes in
 * here and nowhere else.
 */
export const slides: SlideDef[] = [
  { id: 'cover', bare: true, title: 'Duolingo Duos', Component: Cover },
  { id: 'hook', bare: true, title: 'Language learning sucks', serious: true, Component: Hook },
  { id: 'biblioteca', bare: true, title: '¿Dónde está la biblioteca?', Component: Biblioteca },
  { id: 'streak', bare: true, title: 'A 1,000-day streak', Component: Streak },
  { id: 'team', title: 'Who we are', Component: Team },

  { id: 'keep', title: 'What Duolingo gets right', Component: Keep },
  { id: 'game', bare: true, title: 'A great game, for a different skill', Component: Game },
  { id: 'freeze', bare: true, title: 'Uh…', Component: Freeze },
  { id: 'fear', bare: true, title: 'Talking to strangers is scary', Component: Fear },
  { id: 'problem', bare: true, title: 'The problem', serious: true, Component: Problem },

  { id: 'enter', bare: true, title: 'Enter: Duolingo Duos', Component: Enter },
  { id: 'solution', title: 'Talk with Lily or a real learner', Component: Solution },
  { id: 'why', title: 'Why a real person', Component: Why },
  { id: 'landscape', title: 'Everyone else is missing a piece', Component: Landscape },

  // The live demo follows the talk, so the product goes feature by feature here.
  { id: 'f-lily', title: 'Warm up with Lily', Component: FeatureLily },
  { id: 'f-duos', title: 'A real call, behind an avatar', Component: FeatureDuos },
  { id: 'f-rooms', title: 'Rooms: walk into a conversation', Component: FeatureRooms },
  { id: 'safe', title: 'Safe by design', Component: SafeByDesign },
  { id: 'stakes', title: 'Every fear, designed out', Component: Stakes },

  // Growth opens on the problem it solves (an empty room), then the plan, then one slide per step.
  { id: 'edge', title: 'Duolingo already has the crowd', Component: Edge },
  { id: 'launch', title: 'Launch in three steps', Component: Launch },
  { id: 'in-app', title: 'Duo invites you after a lesson', Component: InApp },
  { id: 'growth', title: 'Duos booths at the airport', Component: Booths },
  { id: 'social', title: 'Creators film their first call', Component: Social },
  { id: 'partners', title: 'Partners who reach travelers', Component: Partners },
  { id: 'measure', title: 'How we’d know it works', Component: Measure },

  { id: 'hood', title: 'Your real voice never leaves your phone', Component: UnderTheHood },
  { id: 'ai-team', title: 'AI was our fifth teammate', Component: AiTeam },
  { id: 'ai-loop', title: 'This deck updates itself', Component: AiLoop },

  { id: 'ask', title: 'A six-week beta', Component: Ask },
  { id: 'talks-back', bare: true, title: 'Language learning talks back', Component: TalksBack },
  { id: 'ending', bare: true, title: 'Thank you', Component: Ending },
]

/** The slide after `id` in deck order, or null at the end. */
export function nextOf(id: string): string | null {
  const i = slides.findIndex((slide) => slide.id === id)
  return i < 0 ? null : (slides[i + 1]?.id ?? null)
}
