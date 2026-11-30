/*
 * The people on Duos: Lily, the AI partner; three learners you could be put
 * through to (the first is "you" in the story deck); and the four of us.
 *
 * Lily is Ansu's drawing from the Duolingo Duos prototype (first built as
 * Duolingo Connect), copied as drawn so the slides and the live demo show the
 * same Lily; keep her in step with the prototype.
 *
 * Everyone else is drawn in Duolingo's own avatar build, from one kit on one
 * 280×320 grid: a big boxy head sitting straight on the shirt (no neck), eyes
 * set high and touching, solid pupils, a nose tucked behind the eyes, and hair
 * as a few bold shapes. Layers always stack in one order:
 *
 *   back hair, shirt, ears, head, nose, eyes, cheeks, mouth, front hair, extras
 *
 * so where two shapes overlap it's because one is meant to sit on the other.
 * Front hair stops short of the eyes.
 *
 * The prototype's own note stands: swap for Duolingo's official character
 * assets before anything ships.
 */
import type { ReactNode } from 'react'

/* ---------- Lily, as the prototype draws her ---------- */

export function LilyAvatar({ isSpeaking = false, isEyeRolling = false, isCardIcon = false }: { isSpeaking?: boolean; isEyeRolling?: boolean; isCardIcon?: boolean }) {
  const viewBox = isCardIcon ? '18 14 164 176' : '0 0 200 280';

  return (
    <svg className="avatar-art" viewBox={viewBox} fill="none">
      <rect x="0" y="0" width="200" height="280" fill="#E6DEFF" />
      <g className={isSpeaking ? 'duo-talk' : ''}>
        <path d="M 44 82 C 44 16, 156 16, 156 82 L 172 175 L 25 175 Z" fill="#9B6DFF" />
        <rect x="78" y="218" width="33" height="58" fill="#9B6DFF" />
        <rect x="79" y="144" width="32" height="32" fill="#4A306D" />
        <path d="M 79 167 L 111 167 L 138 208 Q 144 222 128 222 L 62 222 Q 46 222 52 208 Z" fill="#4A306D" />
        <path d="M 67 204 C 71 196, 80 196, 83 200 L 76 208 C 70 208, 66 206, 67 204 Z" fill="#F9C4AC" />
        <path d="M 103 196 C 112 193, 121 199, 120 206 C 118 210, 111 208, 108 202 Z" fill="#F9C4AC" />
        <path d="M 55 212 Q 95 202 133 212" stroke="#3B235A" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M 68 206 L 118 208" stroke="#3B235A" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="155" cy="112" r="12" fill="#F9C4AC" />
        <path d="M 73 56 L 146 56 L 146 119 C 146 136, 134 146, 115 146 L 73 146 Z" fill="#F9C4AC" />
        <rect x="68" y="84" width="27" height="32" rx="13.5" fill="#FFFFFF" />
        <circle
          cx={isEyeRolling ? '85' : '83'}
          cy={isEyeRolling ? '97' : '101'}
          r="7.5"
          fill="#3D314A"
          style={{ transition: 'all 0.25s ease' }}
        />
        <path d="M 68 97 C 68 86, 95 86, 95 97 L 95 101 L 68 101 Z" fill="#9B6DFF" />
        <rect x="99" y="84" width="32" height="32" rx="16" fill="#FFFFFF" />
        <circle
          cx={isEyeRolling ? '116' : '113'}
          cy={isEyeRolling ? '97' : '101'}
          r="7.5"
          fill="#3D314A"
          style={{ transition: 'all 0.25s ease' }}
        />
        <path d="M 99 97 C 99 84, 131 84, 131 97 L 131 101 L 99 101 Z" fill="#9B6DFF" />
        <path d="M 97 109 C 91 116, 90 125, 97 125 C 104 125, 103 116, 97 109 Z" fill="#E08A70" />
        {isSpeaking ? (
          <ellipse cx="115" cy="132" rx="7.5" ry="5.5" fill="#4A306D">
            <animate attributeName="ry" values="1.8;6.5;2.2;5.8;1.8" dur="0.24s" repeatCount="indefinite" />
          </ellipse>
        ) : (
          <path d="M 108 136 Q 118 125 123 130" stroke="#E08A70" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        )}
        <path d="M 75 50 C 78 74, 112 87, 154 87 L 154 45 L 75 45 Z" fill="#9B6DFF" />
        <path d="M 75 52 C 84 74, 114 86, 148 86" stroke="#8556E8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M 44 65 C 44 35, 76 35, 75 52 L 75 175 L 25 175 Z" fill="#A575FF" />
      </g>
    </svg>
  );
}

/* ---------- the kit ---------- */

/** The head: wide and boxy, about half the tile, its chin resting on the shirt. */
const HEAD = { x: 65, y: 92, w: 150, h: 158, r: 30 }
const EYE = { cx: 140, cy: 146, spread: 20, rx: 19, ry: 23 }
const EAR_Y = 164
const MOUTH_Y = 212

/** A tee: wide rounded shoulders, its neckline hidden under the chin. */
const TEE = 'M22 320 C22 272, 44 250, 92 246 L188 246 C236 250, 258 272, 258 320 Z'

/** A tile: the background fills it edge to edge, whatever its shape. */
function Tile({ bg, isSpeaking, children }: { bg: string; isSpeaking: boolean; children: ReactNode }) {
  return (
    <svg className="avatar-art" viewBox="0 0 280 320" preserveAspectRatio="xMidYMid slice" fill="none">
      <rect width="280" height="320" fill={bg} />
      <g className={isSpeaking ? 'duo-talk' : ''}>{children}</g>
    </svg>
  )
}

/** Ears and head. Leave out an ear the hair covers, so it can't show through at the edge. */
function Head({ skin, ears = 'both' }: { skin: string; ears?: 'both' | 'left' | 'none' }) {
  return (
    <>
      {ears !== 'none' && <circle cx={HEAD.x} cy={EAR_Y} r="13" fill={skin} />}
      {ears === 'both' && <circle cx={HEAD.x + HEAD.w} cy={EAR_Y} r="13" fill={skin} />}
      <rect x={HEAD.x} y={HEAD.y} width={HEAD.w} height={HEAD.h} rx={HEAD.r} fill={skin} />
    </>
  )
}

/** A point-up teardrop, drawn before the eyes so its tip tucks behind them. */
function Nose({ fill }: { fill: string }) {
  return (
    <path
      d="M140 150 C134 162, 127 171, 127 177 C127 188, 153 188, 153 177 C153 171, 146 162, 140 150 Z"
      fill={fill}
    />
  )
}

/**
 * Two eyes set high and touching, with big solid pupils; `look` nudges both
 * pupils. `lid` (a skin colour) drops a straight upper lid to just above the
 * middle of each eye, for a relaxed, unbothered look.
 */
function Eyes({
  pupil,
  look = [0, 3],
  lid,
  spread = EYE.spread,
  rx = EYE.rx,
  ry = EYE.ry,
}: {
  pupil: string
  look?: [number, number]
  lid?: string
  spread?: number
  rx?: number
  ry?: number
}) {
  // The lid is a touch bigger than the eye, so no white antialiases round its edge.
  const [lrx, lry] = [rx + 1.5, ry + 1.5]
  const lidY = EYE.cy - 4
  const lidHalf = lrx * Math.sqrt(1 - ((lidY - EYE.cy) / lry) ** 2)
  return (
    <>
      {[-1, 1].map((side) => {
        const cx = EYE.cx + side * spread
        return (
          <g key={side}>
            <ellipse cx={cx} cy={EYE.cy} rx={rx} ry={ry} fill="#FFFFFF" />
            <ellipse cx={cx + look[0]} cy={EYE.cy + look[1]} rx={rx * 0.5} ry={ry * 0.58} fill={pupil} />
            {lid && <path d={`M${cx - lidHalf} ${lidY} A${lrx} ${lry} 0 0 1 ${cx + lidHalf} ${lidY} Z`} fill={lid} />}
          </g>
        )
      })}
    </>
  )
}

/** Flushed cheeks, either side of the nose. */
function Cheeks({ fill }: { fill: string }) {
  return (
    <>
      <ellipse cx="96" cy="188" rx="13" ry="8" fill={fill} />
      <ellipse cx="184" cy="188" rx="13" ry="8" fill={fill} />
    </>
  )
}

/** The mouth while talking, in place of whatever it was doing. */
function Talk() {
  return (
    <ellipse cx="140" cy={MOUTH_Y} rx="9" ry="9" fill="#6E261E">
      <animate attributeName="ry" values="3;10;4;9;3" dur="0.22s" repeatCount="indefinite" />
    </ellipse>
  )
}

/** A closed smile. */
function Smile({ color, isSpeaking }: { color: string; isSpeaking: boolean }) {
  return isSpeaking ? (
    <Talk />
  ) : (
    <path d={`M128 ${MOUTH_Y - 3} Q140 ${MOUTH_Y + 7} 152 ${MOUTH_Y - 3}`} stroke={color} strokeWidth="5" strokeLinecap="round" />
  )
}

/** A small open smile with a row of teeth. */
function Grin({ isSpeaking }: { isSpeaking: boolean }) {
  return isSpeaking ? (
    <Talk />
  ) : (
    <>
      <path d={`M126 ${MOUTH_Y - 6} L154 ${MOUTH_Y - 6} Q152 ${MOUTH_Y + 12} 140 ${MOUTH_Y + 12} Q128 ${MOUTH_Y + 12} 126 ${MOUTH_Y - 6} Z`} fill="#6E261E" />
      <path d={`M129 ${MOUTH_Y - 6} L151 ${MOUTH_Y - 6} L150.5 ${MOUTH_Y - 1} L129.5 ${MOUTH_Y - 1} Z`} fill="#FFFFFF" />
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
      <path d={`M0 ${from} Q140 ${from + 130} 280 ${from} L280 320 L0 320 Z`} fill={ends} clipPath={`url(#${id})`} />
    </>
  )
}

/** A path mirrored left to right across the tile's centre line. */
const mirror = (d: string) =>
  d.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${280 - Number(x)} ${y}`)

/* ---------- learners ---------- */

export function PeerAvatar({ preset = 0, isSpeaking = false }: { preset?: 0 | 1 | 2; isSpeaking?: boolean }) {
  // You, in the story: a cloud of curls, hoops, a white tee.
  if (preset === 0) {
    return (
      <Tile bg="#FDF0A6" isSpeaking={isSpeaking}>
        <g fill="#333333">
          <circle cx="140" cy="70" r="40" />
          <circle cx="100" cy="78" r="34" />
          <circle cx="180" cy="78" r="34" />
          <circle cx="70" cy="108" r="30" />
          <circle cx="210" cy="108" r="30" />
          <circle cx="55" cy="145" r="28" />
          <circle cx="225" cy="145" r="28" />
          <circle cx="52" cy="182" r="26" />
          <circle cx="228" cy="182" r="26" />
          <circle cx="60" cy="215" r="24" />
          <circle cx="220" cy="215" r="24" />
          <rect x="60" y="80" width="160" height="150" />
        </g>
        <path d={TEE} fill="#EFEFEF" />
        <circle cx="63" cy="188" r="10" stroke="#F7EDE2" strokeWidth="4.5" />
        <circle cx="217" cy="188" r="10" stroke="#F7EDE2" strokeWidth="4.5" />
        <Head skin="#D5906C" />
        <Nose fill="#B06A48" />
        <Eyes pupil="#3A2A20" />
        <Cheeks fill="#E27D66" />
        <Smile color="#7A3A24" isSpeaking={isSpeaking} />
        {/* Curls along the hairline and down the temples, clear of the eyes. */}
        <g fill="#333333">
          <circle cx="72" cy="122" r="13" />
          <circle cx="92" cy="102" r="16" />
          <circle cx="115" cy="93" r="18" />
          <circle cx="140" cy="90" r="18" />
          <circle cx="165" cy="93" r="18" />
          <circle cx="188" cy="102" r="16" />
          <circle cx="208" cy="122" r="13" />
        </g>
      </Tile>
    )
  }

  // The barista in the story, and the real learner beside Lily: a red beanie and round glasses.
  if (preset === 1) {
    const sideburn = 'M66 110 L88 110 Q86 126 72 140 Q66 132 66 122 Z'
    return (
      <Tile bg="#D7FFB8" isSpeaking={isSpeaking}>
        <path d={TEE} fill="#1CB0F6" />
        <path d="M104 246 Q140 270 176 246 Z" fill="#1899D6" />
        <Head skin="#F3C19D" />
        <path d={sideburn} fill="#8A5A3C" />
        <path d={mirror(sideburn)} fill="#8A5A3C" />
        <Nose fill="#D99A73" />
        <Eyes pupil="#3C3C3C" spread={27} rx={16} ry={19} />
        <Grin isSpeaking={isSpeaking} />
        {/* Glasses: two rims that stop short of each other, a bridge between, arms back to the ears. */}
        <g stroke="#3C3C3C" strokeWidth="5" strokeLinecap="round">
          <circle cx="113" cy="146" r="23" />
          <circle cx="167" cy="146" r="23" />
          <path d="M136 146 Q140 141 144 146" />
          <path d="M90 142 L66 150" />
          <path d="M190 142 L214 150" />
        </g>
        {/* The beanie: a crown, a cuff that covers its edge, a pom-pom sewn on top. */}
        <path d="M62 100 C62 30, 218 30, 218 100 Z" fill="#FF4B4B" />
        <circle cx="140" cy="42" r="16" fill="#FF4B4B" />
        <rect x="54" y="86" width="172" height="28" rx="14" fill="#EA2B2B" />
      </Tile>
    )
  }

  // A third learner: a flat-top, a yellow tee, a half smile.
  return (
    <Tile bg="#DDF4FF" isSpeaking={isSpeaking}>
      <path d={TEE} fill="#FFC800" />
      <path d="M104 246 Q140 270 176 246 Z" fill="#E5A400" />
      <Head skin="#B9764F" />
      <Nose fill="#94583A" />
      <Eyes pupil="#2B1A10" look={[3, 5]} lid="#B9764F" />
      {isSpeaking ? (
        <Talk />
      ) : (
        <path d={`M128 ${MOUTH_Y} Q142 ${MOUTH_Y + 6} 153 ${MOUTH_Y - 6}`} stroke="#6E3A22" strokeWidth="5" strokeLinecap="round" />
      )}
      <path d="M62 132 L62 62 Q62 38 86 38 L194 38 Q218 38 218 62 L218 132 Q214 116 198 114 L82 114 Q66 116 62 132 Z" fill="#222222" />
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
      <path d={TEE} fill="#232129" />
      <path d="M110 246 L140 304 L170 246 Z" fill={top} />
      <path d="M110 246 L140 304 L124 264 Z M170 246 L140 304 L156 264 Z" fill="#33303A" />
    </>
  )
}

// Annabella's waves: a centre part, a lobe over each side of the forehead, lengths over the shoulders.
const ANNABELLA_BACK =
  'M140 56 C86 56, 52 86, 50 138 C48 170, 40 190, 44 214 C48 238, 36 256, 42 280 C46 300, 38 312, 42 320 L238 320 C242 312, 234 300, 238 280 C244 256, 232 238, 236 214 C240 190, 232 170, 230 138 C228 86, 194 56, 140 56 Z'
const ANNABELLA_FRONT =
  'M140 64 C104 62, 64 80, 56 130 L52 196 C50 230, 40 250, 46 276 C50 298, 44 310, 48 320 L86 320 C84 300, 90 286, 86 268 C82 250, 84 236, 78 218 L72 160 C76 128, 104 102, 140 98 Z'

// Elisa's waves: a side part, a swoop over to her left, the other side tucked behind her ear.
const ELISA_BACK =
  'M132 56 C80 56, 50 86, 50 140 L52 236 Q54 262 80 262 L200 262 L200 320 L236 320 C240 300, 232 284, 236 262 C242 238, 230 222, 236 198 C242 172, 232 156, 232 136 C230 86, 190 56, 132 56 Z'
const ELISA_FRONT =
  'M112 62 C170 58, 226 84, 228 140 C230 168, 222 186, 228 210 C234 236, 222 256, 228 280 C232 300, 226 312, 228 320 L192 320 C196 300, 190 286, 196 266 C200 250, 202 236, 204 220 L208 160 C204 128, 170 108, 128 112 C118 113, 96 116, 84 120 C74 123, 68 126, 64 128 C54 104, 72 70, 112 62 Z'

export function TeamAvatar({ who, isSpeaking = false }: { who: TeamMember; isSpeaking?: boolean }) {
  // Angelina: long straight black hair, blunt bangs down to the eyes, a black top and a pendant on a chain.
  if (who === 'angelina') {
    const hair = '#26211F'
    return (
      <Tile bg="#D7FFB8" isSpeaking={isSpeaking}>
        <path d="M140 60 C88 60, 58 86, 58 130 L44 320 L236 320 L222 130 C222 86, 192 60, 140 60 Z" fill={hair} />
        <path d={TEE} fill="#3E3A43" />
        <path d="M104 246 Q140 276 176 246 Z" fill="#F6C9A6" />
        <path d="M110 250 Q140 296 170 250" stroke="#B8BCC4" strokeWidth="2.5" />
        <circle cx="140" cy="273" r="6" fill="#DADDE2" />
        <Head skin="#F6C9A6" ears="none" />
        <Nose fill="#E0A07C" />
        <Eyes pupil="#2B1D14" />
        <Grin isSpeaking={isSpeaking} />
        {/* Crown, a blunt fringe just clear of the eyes, and a length down each side of the face to the shoulders. */}
        <path
          d="M140 60 C88 60, 58 86, 58 130 L56 320 L84 320 L80 250 L76 118 L204 118 L200 250 L196 320 L224 320 L222 130 C222 86, 192 60, 140 60 Z"
          fill={hair}
        />
      </Tile>
    )
  }

  // Annabella: long waves, dark at the root with caramel lengths, a black blazer and a red clover.
  if (who === 'annabella') {
    return (
      <Tile bg="#DDF4FF" isSpeaking={isSpeaking}>
        <Ombre id="annabella-back" paths={[ANNABELLA_BACK]} root="#5A3A28" ends="#B97A45" from={190} />
        <Blazer top="#F4EBDD" />
        <path d="M118 250 Q140 278 162 250" stroke="#D8AE5A" strokeWidth="2.5" />
        <g fill="#C8202F">
          <circle cx="136.4" cy="266.4" r="3.8" />
          <circle cx="143.6" cy="266.4" r="3.8" />
          <circle cx="136.4" cy="273.6" r="3.8" />
          <circle cx="143.6" cy="273.6" r="3.8" />
        </g>
        <circle cx="140" cy="270" r="1.6" fill="#D8AE5A" />
        <Head skin="#F3C5A0" ears="none" />
        <Nose fill="#DB9C76" />
        <Eyes pupil="#3A2418" />
        <Cheeks fill="#F29C8A" />
        <Grin isSpeaking={isSpeaking} />
        <Ombre id="annabella-front" paths={[ANNABELLA_FRONT, mirror(ANNABELLA_FRONT)]} root="#5A3A28" ends="#B97A45" from={190} />
      </Tile>
    )
  }

  // Ansu: short dark hair with a heavy fringe, a dark jacket with a fleece collar, headphones round the neck.
  if (who === 'ansu') {
    const collar = 'M58 264 Q72 244 104 244 L112 270 Q84 280 58 264 Z'
    return (
      <Tile bg="#F3E3FF" isSpeaking={isSpeaking}>
        <path d={TEE} fill="#1F2633" />
        <path d="M108 246 L172 246 L166 320 L114 320 Z" fill="#F4F4F4" />
        <path d={collar} fill="#E9E4DA" />
        <path d={mirror(collar)} fill="#E9E4DA" />
        {/* The cups rest on the collarbones either side of the jaw; the band runs up behind the head. */}
        <path d="M78 256 Q72 232 92 226 M202 256 Q208 232 188 226" stroke="#C9CCD1" strokeWidth="9" strokeLinecap="round" />
        <rect x="60" y="248" width="34" height="42" rx="15" fill="#E3E5E8" />
        <rect x="186" y="248" width="34" height="42" rx="15" fill="#E3E5E8" />
        <rect x="69" y="259" width="16" height="20" rx="8" fill="#C3C6CB" />
        <rect x="195" y="259" width="16" height="20" rx="8" fill="#C3C6CB" />
        <Head skin="#EFC3A0" />
        <Nose fill="#D89A74" />
        <Eyes pupil="#2A1C14" />
        <Smile color="#B5664F" isSpeaking={isSpeaking} />
        {/* A cap of hair with height on top, a fringe cut in soft points, sideburns down to the ears. */}
        <path
          d="M62 146 C54 76, 96 48, 140 48 C184 48, 226 76, 218 146 L208 146 C208 128, 204 116, 198 106 C190 116, 178 116, 172 106 C164 116, 150 116, 140 106 C130 116, 116 116, 108 106 C102 116, 90 116, 82 106 C76 116, 72 128, 72 146 Z"
          fill="#1E1B1D"
        />
      </Tile>
    )
  }

  // Elisa: long dark waves warming to auburn, a black blazer over a white blouse, small hoops, red lips.
  return (
    <Tile bg="#FFEBCC" isSpeaking={isSpeaking}>
      <Ombre id="elisa-back" paths={[ELISA_BACK]} root="#3B241A" ends="#7C3F26" from={196} />
      <Blazer top="#FFFFFF" />
      <circle cx="63" cy="187" r="9" stroke="#E2C27A" strokeWidth="4" />
      <Head skin="#ECBC98" ears="left" />
      <Nose fill="#D49470" />
      <Eyes pupil="#2B1D14" />
      {isSpeaking ? (
        <Talk />
      ) : (
        <path
          d={`M127 ${MOUTH_Y - 4} Q140 ${MOUTH_Y + 9} 153 ${MOUTH_Y - 4} Q140 ${MOUTH_Y + 1} 127 ${MOUTH_Y - 4} Z`}
          fill="#C0393F"
          stroke="#C0393F"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      <Ombre id="elisa-front" paths={[ELISA_FRONT]} root="#3B241A" ends="#7C3F26" from={196} />
    </Tile>
  )
}
