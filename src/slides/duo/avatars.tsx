/*
 * The people on Duos: Lily, the AI partner; three learners you could be put
 * through to (the first is "you" in the story deck); and the four of us.
 *
 * They started as Ansu's drawings in the Duolingo Duos prototype (first built
 * as Duolingo Connect) and are redrawn here in Duolingo's own avatar build,
 * so they no longer match the prototype line for line. Everyone is made from
 * one kit on one 280×320 grid, stacked in one order:
 *
 *   back hair, torso, neck, ears, head, nose, eyes, mouth, front hair, extras
 *
 * so where two shapes overlap it is because one is meant to sit on the other
 * (the nose tucks behind the eyes, a fringe lies over the forehead), never by
 * accident. Front hair stops at least 4 units short of the eyes.
 *
 * The prototype's own note stands: swap for Duolingo's official character
 * assets before anything ships.
 */
import type { ReactNode } from 'react'

/* ---------- the kit ---------- */

/** The head every character shares; ears, eyes and mouths are placed on it. */
const HEAD = { x: 80, y: 112, w: 120, h: 118, r: 38 }
const EYE = { cx: 140, cy: 160, spread: 19, rx: 18, ry: 22 }
const MOUTH_Y = 210

/** A torso with rounded shoulders, its neckline just under the chin. */
const TORSO = 'M66 320 L80 266 Q86 246 110 244 L170 244 Q194 246 200 266 L214 320 Z'

/**
 * A tile, framed tight the way Duolingo frames its avatars: the 280×320 grid
 * cropped to the hair and shoulders. The background fills it edge to edge.
 */
function Tile({ bg, isSpeaking, children }: { bg: string; isSpeaking: boolean; children: ReactNode }) {
  return (
    <svg className="avatar-art" viewBox="25 44 230 263" preserveAspectRatio="xMidYMid slice" fill="none">
      <rect width="280" height="320" fill={bg} />
      <g className={isSpeaking ? 'duo-talk' : ''}>{children}</g>
    </svg>
  )
}

/**
 * Neck, ears and head in one skin; `shade` is the neck, in the head's shadow.
 * Leave out an ear the hair covers, so it can't show through at the edge.
 */
function Head({ skin, shade, ears = 'both' }: { skin: string; shade: string; ears?: 'both' | 'left' | 'none' }) {
  return (
    <>
      <rect x="121" y="212" width="38" height="40" fill={shade} />
      {ears !== 'none' && <circle cx={HEAD.x + 2} cy="172" r="15" fill={skin} />}
      {ears === 'both' && <circle cx={HEAD.x + HEAD.w - 2} cy="172" r="15" fill={skin} />}
      <rect x={HEAD.x} y={HEAD.y} width={HEAD.w} height={HEAD.h} rx={HEAD.r} fill={skin} />
    </>
  )
}

/** A point-up teardrop, drawn before the eyes so its tip tucks behind them. */
function Nose({ fill }: { fill: string }) {
  return (
    <path
      d="M140 166 C136 175, 129 183, 129 189 C129 196, 151 196, 151 189 C151 183, 144 175, 140 166 Z"
      fill={fill}
    />
  )
}

/**
 * Two big eyes nearly touching. `look` nudges both pupils; the catchlight
 * stays inside the pupil wherever it goes.
 */
function Eyes({
  iris,
  look = [0, 2],
  spread = EYE.spread,
  rx = EYE.rx,
  ry = EYE.ry,
}: {
  iris: string
  look?: [number, number]
  spread?: number
  rx?: number
  ry?: number
}) {
  return (
    <>
      {[-1, 1].map((side) => {
        const cx = EYE.cx + side * spread
        const px = cx + look[0]
        const py = EYE.cy + look[1]
        return (
          <g key={side}>
            <ellipse cx={cx} cy={EYE.cy} rx={rx} ry={ry} fill="#FFFFFF" />
            <ellipse cx={px} cy={py} rx={rx / 2} ry={ry / 2 + 0.5} fill={iris} style={{ transition: 'cx 0.25s ease, cy 0.25s ease' }} />
            <circle cx={px - 3} cy={py - 4.5} r="3" fill="#FFFFFF" style={{ transition: 'cx 0.25s ease, cy 0.25s ease' }} />
          </g>
        )
      })}
    </>
  )
}

/** The mouth while talking, in place of whatever it was doing. */
function Talk({ fill = '#6E261E' }: { fill?: string }) {
  return (
    <ellipse cx="140" cy={MOUTH_Y} rx="10" ry="10" fill={fill}>
      <animate attributeName="ry" values="4;11;5;10;4" dur="0.22s" repeatCount="indefinite" />
    </ellipse>
  )
}

/** A closed smile. */
function Smile({ color, isSpeaking }: { color: string; isSpeaking: boolean }) {
  return isSpeaking ? (
    <Talk />
  ) : (
    <path d={`M127 ${MOUTH_Y - 4} Q140 ${MOUTH_Y + 7} 153 ${MOUTH_Y - 4}`} stroke={color} strokeWidth="5" strokeLinecap="round" />
  )
}

/** A wide open smile with a row of teeth. */
function Grin({ isSpeaking }: { isSpeaking: boolean }) {
  return isSpeaking ? (
    <Talk />
  ) : (
    <>
      <path d="M124 201 L156 201 Q154 221 140 221 Q126 221 124 201 Z" fill="#6E261E" />
      <path d="M126.5 201 L153.5 201 L153 207 L127 207 Z" fill="#FFFFFF" />
    </>
  )
}

/**
 * Hair in two tones, `root` then `ends`, split along a sweep that starts at `from`
 * on the outside and dips lower towards the face, the way balayage is painted.
 * The ends are cut by the hair's own outline, so they can't spill past it.
 * `id` names that cut; it is fixed per character, so every copy of an avatar
 * on the page (slide, thumbnail) points at an identical clip.
 */
function Ombre({ id, paths, root, ends, from }: { id: string; paths: string[]; root: string; ends: string; from: number }) {
  return (
    <>
      <clipPath id={id}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </clipPath>
      {paths.map((d) => (
        <path key={d} d={d} fill={root} />
      ))}
      <path
        d={`M0 ${from} Q140 ${from + 130} 280 ${from} L280 320 L0 320 Z`}
        fill={ends}
        clipPath={`url(#${id})`}
      />
    </>
  )
}

/** A path mirrored left to right across the tile's centre line. */
const mirror = (d: string) =>
  d.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${280 - Number(x)} ${y}`)

/* ---------- Lily ---------- */

const LILY = { bg: '#E6DEFF', skin: '#F9C4AC', nose: '#E08A70', hair: '#9B6DFF', hairBack: '#7F52E0', top: '#4A306D', collar: '#5C3D86' }

/** Upper lids in her purple, cut straight across: she has seen it all before. */
function LilyLids() {
  return (
    <>
      {[-1, 1].map((side) => {
        const cx = EYE.cx + side * EYE.spread
        const y = EYE.cy + 1
        const half = EYE.rx * Math.sqrt(1 - ((y - EYE.cy) / EYE.ry) ** 2)
        return <path key={side} d={`M${cx - half} ${y} A${EYE.rx} ${EYE.ry} 0 1 1 ${cx + half} ${y} Z`} fill={LILY.hair} />
      })}
    </>
  )
}

export function LilyAvatar({ isSpeaking = false, isEyeRolling = false }: { isSpeaking?: boolean; isEyeRolling?: boolean }) {
  return (
    <Tile bg={LILY.bg} isSpeaking={isSpeaking}>
      {/* Straight lengths falling behind the shoulders. */}
      <path d="M68 150 C68 90, 212 90, 212 150 L214 262 Q214 274 202 274 L78 274 Q66 274 66 262 Z" fill={LILY.hairBack} />
      <path d={TORSO} fill={LILY.top} />
      {/* A turtleneck up under the chin: it is her neck, so it sits behind the head. */}
      <rect x="112" y="208" width="56" height="44" rx="14" fill={LILY.collar} />
      <Head skin={LILY.skin} shade={LILY.collar} />
      <Nose fill={LILY.nose} />
      <Eyes iris="#3D314A" look={isEyeRolling ? [3, -7] : [-1, 6]} />
      <LilyLids />
      {isSpeaking ? (
        <Talk fill="#4A306D" />
      ) : (
        <path d={`M130 ${MOUTH_Y} Q143 ${MOUTH_Y - 6} 153 ${MOUTH_Y - 3}`} stroke={LILY.nose} strokeWidth="4.5" strokeLinecap="round" />
      )}
      {/* One long swoop: across the forehead from her left, down over her right cheek. Her left ear shows. */}
      <path
        d="M72 150 C72 96, 208 92, 208 146 C204 136, 196 130, 186 128 C160 124, 116 126, 96 150 L92 252 Q92 266 82 266 Q70 266 70 252 Z"
        fill={LILY.hair}
      />
    </Tile>
  )
}

/* ---------- learners ---------- */

export function PeerAvatar({ preset = 0, isSpeaking = false }: { preset?: 0 | 1 | 2; isSpeaking?: boolean }) {
  // You, in the story: a cloud of curls, hoops, a white tee.
  if (preset === 0) {
    const skin = '#D5906C'
    return (
      <Tile bg="#FDF0A6" isSpeaking={isSpeaking}>
        <g fill="#333333">
          <circle cx="140" cy="94" r="44" />
          <circle cx="98" cy="100" r="38" />
          <circle cx="182" cy="100" r="38" />
          <circle cx="72" cy="136" r="34" />
          <circle cx="208" cy="136" r="34" />
          <circle cx="64" cy="176" r="32" />
          <circle cx="216" cy="176" r="32" />
          <circle cx="74" cy="212" r="28" />
          <circle cx="206" cy="212" r="28" />
          <rect x="72" y="100" width="136" height="120" />
        </g>
        <path d={TORSO} fill="#EFEFEF" />
        <path d="M116 244 Q140 262 164 244 Z" fill="#DADADA" />
        <circle cx="82" cy="196" r="11" stroke="#F7EDE2" strokeWidth="5" />
        <circle cx="198" cy="196" r="11" stroke="#F7EDE2" strokeWidth="5" />
        <Head skin={skin} shade="#B87352" />
        <Nose fill="#8F5136" />
        <Eyes iris="#1E78D6" />
        <Smile color="#7A3A24" isSpeaking={isSpeaking} />
        {/* Curls along the hairline, clear of the eyes. */}
        <g fill="#333333">
          <circle cx="100" cy="118" r="16" />
          <circle cx="124" cy="108" r="18" />
          <circle cx="156" cy="108" r="18" />
          <circle cx="180" cy="118" r="16" />
        </g>
      </Tile>
    )
  }

  // The barista in the story, and the real learner beside Lily: a red beanie and round glasses.
  if (preset === 1) {
    return (
      <Tile bg="#D7FFB8" isSpeaking={isSpeaking}>
        <path d={TORSO} fill="#1CB0F6" />
        <path d="M114 244 Q140 266 166 244 Z" fill="#1899D6" />
        <Head skin="#F3C19D" shade="#DCA47F" />
        {/* Sideburns, under the cuff. */}
        <path d="M80 130 L96 130 L96 150 Q88 156 80 150 Z" fill="#8A5A3C" />
        <path d={mirror('M80 130 L96 130 L96 150 Q88 156 80 150 Z')} fill="#8A5A3C" />
        <Nose fill="#C68B63" />
        <Eyes iris="#58CC02" spread={23} rx={15} ry={19} />
        <Grin isSpeaking={isSpeaking} />
        {/* Glasses: two rims that stop short of each other, a bridge between, arms to the ears. */}
        <g stroke="#333333" strokeWidth="5" strokeLinecap="round">
          <rect x="98" y="137" width="38" height="46" rx="19" />
          <rect x="144" y="137" width="38" height="46" rx="19" />
          <path d="M136 156 Q140 152 144 156" />
          <path d="M98 154 L84 150" />
          <path d="M182 154 L196 150" />
        </g>
        {/* The beanie: crown, a ribbed cuff over the forehead, and a pom-pom sewn on top. */}
        <path d="M82 122 C82 60, 198 60, 198 122 Z" fill="#FF4B4B" />
        <circle cx="140" cy="66" r="15" fill="#FF4B4B" />
        <rect x="74" y="108" width="132" height="24" rx="12" fill="#EA2B2B" />
      </Tile>
    )
  }

  // A third learner: a neat high-top, a yellow tee.
  return (
    <Tile bg="#DDF4FF" isSpeaking={isSpeaking}>
      <path d={TORSO} fill="#FFC800" />
      <path d="M114 244 Q140 266 166 244 Z" fill="#E5A400" />
      <Head skin="#B9764F" shade="#9A5D3C" />
      <Nose fill="#7A4528" />
      <Eyes iris="#3B2314" look={[2, 2]} />
      <Grin isSpeaking={isSpeaking} />
      <path d="M78 150 L78 100 Q78 72 106 72 L174 72 Q202 72 202 100 L202 150 Q198 128 178 124 L102 124 Q82 128 78 150 Z" fill="#222222" />
    </Tile>
  )
}

/* ---------- the team ---------- */

/*
 * Each of us from our photos, in the same build as the learners above, so we
 * look like people you could be put through to on Duos.
 */

export type TeamMember = 'angelina' | 'annabella' | 'elisa' | 'ansu'

/** A blazer, open over a top that shows in a V. */
function Blazer({ top }: { top: string }) {
  return (
    <>
      <path d={TORSO} fill="#222027" />
      <path d="M112 244 L140 304 L168 244 Z" fill={top} />
      <path d="M112 244 L140 304 L126 262 Z M168 244 L140 304 L154 262 Z" fill="#2E2B34" />
    </>
  )
}

// Annabella's waves: a centre part, each side a curtain down past the shoulder.
const ANNABELLA_BACK =
  'M140 84 C92 84, 66 110, 66 156 C66 180, 58 196, 62 216 C66 236, 54 252, 60 272 C64 290, 56 302, 62 318 L218 318 C224 302, 216 290, 220 272 C226 252, 214 236, 218 216 C222 196, 214 180, 214 156 C214 110, 188 84, 140 84 Z'
const ANNABELLA_CURTAIN =
  'M140 96 C108 94, 82 112, 78 150 C74 176, 78 196, 76 216 C74 236, 84 256, 78 276 C76 290, 82 298, 92 300 C104 292, 98 278, 102 262 C106 246, 96 232, 100 216 C104 200, 92 182, 94 162 C96 134, 116 114, 140 108 Z'

// Elisa's waves: a deep side part, a swoop over to her left, the other side tucked behind the ear.
const ELISA_BACK =
  'M132 80 C86 80, 64 108, 64 152 L66 236 Q66 256 90 258 L196 258 L196 304 C214 304, 222 292, 220 274 C218 256, 230 240, 222 216 C216 196, 228 178, 222 150 C216 104, 184 80, 132 80 Z'
const ELISA_FRONT =
  'M116 88 C164 82, 212 104, 212 150 C212 176, 204 192, 210 214 C216 236, 204 254, 210 274 C214 290, 206 300, 194 302 C182 294, 188 280, 184 266 C180 248, 192 234, 186 216 C180 198, 192 178, 190 156 C188 136, 166 124, 128 128 C112 130, 94 138, 86 150 Q80 156 74 150 C74 116, 92 96, 116 88 Z'

export function TeamAvatar({ who, isSpeaking = false }: { who: TeamMember; isSpeaking?: boolean }) {
  // Angelina: long straight black hair, blunt bangs, a black top and a pendant on a cord.
  if (who === 'angelina') {
    const hair = '#26211F'
    return (
      <Tile bg="#D7FFB8" isSpeaking={isSpeaking}>
        <path d="M66 150 C66 86, 214 86, 214 150 L218 320 L62 320 Z" fill={hair} />
        <path d={TORSO} fill="#3E3A43" />
        <Head skin="#F6C9A6" shade="#E2AD88" ears="none" />
        <path d="M122 246 Q140 286 158 246" stroke="#1A1A1A" strokeWidth="2.5" />
        <circle cx="140" cy="273" r="6" fill="#C9CED6" />
        <circle cx="138" cy="271" r="2" fill="#FFFFFF" />
        <Nose fill="#D9926E" />
        <Eyes iris="#3B2314" />
        <Grin isSpeaking={isSpeaking} />
        {/* Crown, a blunt fringe just above the eyes, and a length down each side of the face. */}
        <path
          d="M140 86 C96 86, 72 108, 72 150 L72 300 Q72 306 78 306 L92 306 Q98 306 97 300 L92 186 L90 134 L190 134 L188 186 L183 300 Q182 306 188 306 L202 306 Q208 306 208 300 L208 150 C208 108, 184 86, 140 86 Z"
          fill={hair}
        />
        <path d="M110 100 Q140 92 170 100" stroke="#3C3532" strokeWidth="4" strokeLinecap="round" />
      </Tile>
    )
  }

  // Annabella: long waves, dark at the root with caramel lengths, a black blazer and a red clover.
  if (who === 'annabella') {
    return (
      <Tile bg="#DDF4FF" isSpeaking={isSpeaking}>
        <Ombre id="annabella-back" paths={[ANNABELLA_BACK]} root="#5A3A28" ends="#B97A45" from={176} />
        <Blazer top="#F4EBDD" />
        <Head skin="#F3C5A0" shade="#DFA982" ears="none" />
        <path d="M122 246 Q140 272 158 246" stroke="#D8AE5A" strokeWidth="2.5" />
        <g fill="#C8202F">
          <circle cx="136" cy="264" r="4" />
          <circle cx="144" cy="264" r="4" />
          <circle cx="136" cy="272" r="4" />
          <circle cx="144" cy="272" r="4" />
        </g>
        <circle cx="140" cy="268" r="1.8" fill="#D8AE5A" />
        <Nose fill="#D58C68" />
        {/* Lashes flick out from the outer corner of each eye. */}
        <g stroke="#2A1A12" strokeWidth="3.5" strokeLinecap="round">
          <path d="M106 152 L97 147 M110 145 L103 137" />
          <path d={mirror('M106 152 L97 147 M110 145 L103 137')} />
        </g>
        <Eyes iris="#4A2E1F" />
        <Grin isSpeaking={isSpeaking} />
        <Ombre id="annabella-front" paths={[ANNABELLA_CURTAIN, mirror(ANNABELLA_CURTAIN)]} root="#5A3A28" ends="#B97A45" from={176} />
      </Tile>
    )
  }

  // Ansu: short dark hair with a heavy fringe, a dark jacket with a fleece collar, headphones round the neck.
  if (who === 'ansu') {
    return (
      <Tile bg="#F3E3FF" isSpeaking={isSpeaking}>
        <path d={TORSO} fill="#1F2633" />
        <path d="M118 244 L162 244 L156 320 L124 320 Z" fill="#F4F4F4" />
        <path d="M82 262 Q92 240 118 242 L126 264 Q104 274 82 262 Z" fill="#E9E4DA" />
        <path d={mirror('M82 262 Q92 240 118 242 L126 264 Q104 274 82 262 Z')} fill="#E9E4DA" />
        {/* The band runs behind the neck; only its ends show. */}
        <path d="M106 256 Q112 236 130 230 M174 256 Q168 236 150 230" stroke="#C9CCD1" strokeWidth="8" strokeLinecap="round" />
        <Head skin="#EFC3A0" shade="#DAA57F" />
        <rect x="92" y="250" width="28" height="36" rx="13" fill="#E3E5E8" />
        <rect x="160" y="250" width="28" height="36" rx="13" fill="#E3E5E8" />
        <rect x="99" y="258" width="14" height="20" rx="7" fill="#C3C6CB" />
        <rect x="167" y="258" width="14" height="20" rx="7" fill="#C3C6CB" />
        <Nose fill="#D08C68" />
        <Eyes iris="#2A1C14" />
        <Smile color="#B5664F" isSpeaking={isSpeaking} />
        {/* A helmet of hair down to the ears, the fringe cut in soft points. */}
        <path
          d="M78 152 C72 96, 104 74, 140 74 C176 74, 208 96, 202 152 L196 152 C194 142, 192 134, 186 128 C180 134, 170 134, 163 126 C156 134, 147 134, 140 126 C133 134, 124 134, 117 126 C110 134, 100 134, 94 128 C88 134, 86 142, 84 152 Z"
          fill="#1E1B1D"
        />
      </Tile>
    )
  }

  // Elisa: long dark waves warming to auburn, a black blazer over a white blouse, small hoops, red lips.
  return (
    <Tile bg="#FFEBCC" isSpeaking={isSpeaking}>
      <Ombre id="elisa-back" paths={[ELISA_BACK]} root="#3B241A" ends="#7C3F26" from={186} />
      <Blazer top="#FFFFFF" />
      <Head skin="#ECBC98" shade="#D8A27C" ears="left" />
      <circle cx="80" cy="194" r="10" stroke="#E2C27A" strokeWidth="4" />
      <Nose fill="#CF8664" />
      <Eyes iris="#3B2314" />
      {isSpeaking ? (
        <Talk />
      ) : (
        <path d={`M125 ${MOUTH_Y - 6} Q140 ${MOUTH_Y + 10} 155 ${MOUTH_Y - 6} Q140 ${MOUTH_Y} 125 ${MOUTH_Y - 6} Z`} fill="#B8343C" stroke="#B8343C" strokeWidth="3" strokeLinejoin="round" />
      )}
      <Ombre id="elisa-front" paths={[ELISA_FRONT]} root="#3B241A" ends="#7C3F26" from={186} />
    </Tile>
  )
}
