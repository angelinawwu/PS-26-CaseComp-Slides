import type { SlideDef } from '../slides/registry'
import { chapterOf } from './chapters'

/**
 * The slide's chapter, small in the bottom-left corner, in the chapter's
 * colour. It sits on the stage, not in the slide, so it holds still while the
 * pages turn under it and only fades to the new name when the chapter changes.
 */
export function ChapterTag({ slide }: { slide: SlideDef }) {
  const chapter = slide.bare ? null : chapterOf(slide.id)
  if (!chapter || chapter.untagged) return null
  return (
    <p key={chapter.label} className="chapter-tag" style={{ color: `var(--${chapter.color})` }}>
      {chapter.label}
    </p>
  )
}
