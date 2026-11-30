/*
 * The characters from Ansu's Duolingo Duos prototype (first built as Duolingo Connect) (src/App.jsx), so the
 * slides and the live demo show the same people: Lily, the AI partner, and the
 * three avatars a learner can call as (Maya, the learner, and you). Copied as
 * drawn, typed for the deck; keep them in step with the prototype.
 *
 * The prototype's own note stands: swap for Duolingo's official character
 * assets before anything ships.
 */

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


export function PeerAvatar({ preset = 0, isSpeaking = false }: { preset?: 0 | 1 | 2; isSpeaking?: boolean }) {
  const mouth = (cx: number, cy: number, fill: string) =>
    isSpeaking ? (
      <ellipse cx={cx} cy={cy} rx="9" ry="11" fill={fill}>
        <animate attributeName="ry" values="4;12;5;11;4" dur="0.22s" repeatCount="indefinite" />
      </ellipse>
    ) : (
      <circle cx={cx} cy={cy} r="8" fill={fill} />
    );

  if (preset === 0) {
    return (
      <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
        <rect width="280" height="320" fill="#FDF0A6" />
        <g className={isSpeaking ? 'duo-talk' : ''}>
          <g fill="#333333">
            <circle cx="140" cy="70" r="46" />
            <circle cx="95" cy="84" r="42" />
            <circle cx="185" cy="84" r="42" />
            <circle cx="68" cy="126" r="39" />
            <circle cx="212" cy="126" r="39" />
            <circle cx="64" cy="174" r="36" />
            <circle cx="216" cy="174" r="36" />
            <circle cx="84" cy="212" r="30" />
            <circle cx="196" cy="212" r="30" />
            <circle cx="140" cy="135" r="72" />
          </g>
          <path d="M72 320 L92 240 Q140 234 188 240 L208 320 Z" fill="#EFEFEF" />
          <rect x="98" y="216" width="84" height="32" rx="10" fill="#EFEFEF" />
          <circle cx="76" cy="166" r="18" fill="#D5906C" />
          <circle cx="204" cy="166" r="18" fill="#D5906C" />
          <circle cx="77" cy="187" r="17" stroke="#F7EDE2" strokeWidth="6" fill="none" />
          <circle cx="203" cy="187" r="17" stroke="#F7EDE2" strokeWidth="6" fill="none" />
          <rect x="82" y="106" width="116" height="120" rx="34" fill="#D5906C" />
          <rect x="108" y="130" width="29" height="41" rx="14.5" fill="#FFFFFF" />
          <rect x="143" y="130" width="29" height="41" rx="14.5" fill="#FFFFFF" />
          <rect x="118" y="140" width="14" height="24" rx="7" fill="#1E78D6" />
          <circle cx="117" cy="149" r="5" fill="#FFFFFF" />
          <rect x="153" y="140" width="14" height="24" rx="7" fill="#1E78D6" />
          <circle cx="152" cy="149" r="5" fill="#FFFFFF" />
          <path d="M140 163 C135 172, 131 183, 140 183 C149 183, 145 172, 140 163 Z" fill="#8F5136" />
          {mouth(152, 197, '#6E261E')}
          <path d="M154 210 Q165 209 167 197" stroke="#B87352" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    );
  }

  if (preset === 1) {
    return (
      <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
        <rect width="280" height="320" fill="#D7FFB8" />
        <g className={isSpeaking ? 'duo-talk' : ''}>
          <path d="M64 320 L84 242 Q140 234 196 242 L216 320 Z" fill="#1CB0F6" />
          <rect x="94" y="218" width="92" height="30" rx="14" fill="#1899D6" />
          <circle cx="76" cy="166" r="18" fill="#F3C19D" />
          <circle cx="204" cy="166" r="18" fill="#F3C19D" />
          <rect x="82" y="108" width="116" height="118" rx="34" fill="#F3C19D" />
          <path d="M78 132 C78 72, 202 72, 202 132 L198 116 L82 116 Z" fill="#FF4B4B" />
          <rect x="74" y="96" width="132" height="26" rx="13" fill="#EA2B2B" />
          <circle cx="140" cy="68" r="16" fill="#FF4B4B" />
          <rect x="108" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
          <rect x="144" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
          <rect x="118" y="142" width="13" height="23" rx="6.5" fill="#58CC02" />
          <circle cx="117" cy="151" r="4.5" fill="#FFFFFF" />
          <rect x="154" y="142" width="13" height="23" rx="6.5" fill="#58CC02" />
          <circle cx="153" cy="151" r="4.5" fill="#FFFFFF" />
          <circle cx="122" cy="152" r="22" stroke="#333333" strokeWidth="5" fill="none" />
          <circle cx="158" cy="152" r="22" stroke="#333333" strokeWidth="5" fill="none" />
          <line x1="144" y1="152" x2="136" y2="152" stroke="#333333" strokeWidth="5" />
          <path d="M140 164 C135 173, 131 184, 140 184 C149 184, 145 173, 140 164 Z" fill="#C68B63" />
          {mouth(148, 198, '#6E261E')}
          <path d="M150 210 Q161 209 163 198" stroke="#C68B63" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
      <rect width="280" height="320" fill="#DDF4FF" />
      <g className={isSpeaking ? 'duo-talk' : ''}>
        <path d="M68 320 L88 242 Q140 234 192 242 L212 320 Z" fill="#FFC800" />
        <rect x="98" y="218" width="84" height="30" rx="12" fill="#E5A400" />
        <circle cx="76" cy="166" r="18" fill="#B9764F" />
        <circle cx="204" cy="166" r="18" fill="#B9764F" />
        <rect x="82" y="108" width="116" height="118" rx="34" fill="#B9764F" />
        <path d="M74 128 C70 68, 210 68, 206 128 C180 102, 110 102, 74 128 Z" fill="#222222" />
        <circle cx="115" cy="86" r="24" fill="#222222" />
        <circle cx="160" cy="84" r="26" fill="#222222" />
        <rect x="108" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
        <rect x="144" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
        <rect x="118" y="142" width="13" height="23" rx="6.5" fill="#3B2314" />
        <circle cx="117" cy="151" r="4.5" fill="#FFFFFF" />
        <rect x="154" y="142" width="13" height="23" rx="6.5" fill="#3B2314" />
        <circle cx="153" cy="151" r="4.5" fill="#FFFFFF" />
        <path d="M140 163 C135 172, 131 183, 140 183 C149 183, 145 172, 140 163 Z" fill="#7A4528" />
        {mouth(150, 197, '#4A1812')}
        <path d="M152 210 Q163 209 165 197" stroke="#8A5232" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}


/*
 * The team, drawn from our photos in the same build as the learners above
 * (same head, eyes and nose), so we look like people you could call on Duos.
 */

export type TeamMember = 'angelina' | 'annabella' | 'elisa' | 'ansu'

/** Eyes and nose, as the learners have them. */
function Face({ iris, nose }: { iris: string; nose: string }) {
  return (
    <>
      <rect x="108" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
      <rect x="144" y="132" width="28" height="40" rx="14" fill="#FFFFFF" />
      <rect x="118" y="142" width="13" height="23" rx="6.5" fill={iris} />
      <circle cx="117" cy="151" r="4.5" fill="#FFFFFF" />
      <rect x="154" y="142" width="13" height="23" rx="6.5" fill={iris} />
      <circle cx="153" cy="151" r="4.5" fill="#FFFFFF" />
      <path d="M140 163 C135 172, 131 183, 140 183 C149 183, 145 172, 140 163 Z" fill={nose} />
    </>
  )
}

/** A wide open smile with a row of teeth; it talks like the learners do. */
function Grin({ isSpeaking, lip }: { isSpeaking: boolean; lip: string }) {
  return isSpeaking ? (
    <ellipse cx="140" cy="200" rx="11" ry="11" fill="#6E261E">
      <animate attributeName="ry" values="4;12;5;11;4" dur="0.22s" repeatCount="indefinite" />
    </ellipse>
  ) : (
    <>
      <path d="M120 192 L160 192 Q158 214 140 214 Q122 214 120 192 Z" fill="#6E261E" />
      <path d="M122 192 L158 192 L157 199 L123 199 Z" fill="#FFFFFF" />
      <path d="M120 192 L160 192" stroke={lip} strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

/** Long waves with a centre part, behind the shoulders: dark at the root, `ends` below. */
function WavesBack({ root, ends }: { root: string; ends: string }) {
  return (
    <>
      <path d="M72 150 C62 74, 218 74, 208 150 L212 180 Q228 200 214 222 Q230 246 212 270 Q226 292 210 320 L70 320 Q54 292 68 270 Q50 246 66 222 Q52 200 68 180 Z" fill={root} />
      <path d="M66 222 Q50 246 68 270 Q54 292 70 320 L210 320 Q226 292 212 270 Q230 246 214 222 Z" fill={ends} />
    </>
  )
}

/** The same waves in front: the part over the forehead, and a length over each shoulder. */
function WavesFront({ root, ends }: { root: string; ends: string }) {
  return (
    <>
      <path d="M140 100 C104 98, 80 118, 78 178 L94 170 Q100 126 140 112 Z" fill={root} />
      <path d="M140 100 C176 98, 200 118, 202 178 L186 170 Q180 126 140 112 Z" fill={root} />
      <path d="M78 170 Q66 200 80 228 L102 228 Q92 200 96 166 Z" fill={root} />
      <path d="M202 170 Q214 200 200 228 L178 228 Q188 200 184 166 Z" fill={root} />
      <path d="M80 228 Q68 258 84 292 L104 290 Q94 258 102 228 Z" fill={ends} />
      <path d="M200 228 Q212 258 196 292 L176 290 Q186 258 178 228 Z" fill={ends} />
    </>
  )
}

export function TeamAvatar({ who, isSpeaking = false }: { who: TeamMember; isSpeaking?: boolean }) {
  // Angelina: long straight black hair, full bangs, a black top and a pendant on a cord.
  if (who === 'angelina') {
    return (
      <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
        <rect width="280" height="320" fill="#D7FFB8" />
        <g className={isSpeaking ? 'duo-talk' : ''}>
          <path d="M70 150 C62 70, 218 70, 210 150 L224 320 L56 320 Z" fill="#26211F" />
          <path d="M64 320 L84 246 Q140 236 196 246 L216 320 Z" fill="#3A3238" />
          <rect x="112" y="214" width="56" height="34" rx="12" fill="#F6C9A6" />
          <path d="M112 236 Q140 252 168 236" stroke="#E8B48F" strokeWidth="3" strokeLinecap="round" />
          <path d="M108 246 Q140 290 172 246" stroke="#1E1E1E" strokeWidth="3" fill="none" />
          <circle cx="140" cy="282" r="7" fill="#C9CED6" />
          <circle cx="138" cy="280" r="2.5" fill="#FFFFFF" />
          <rect x="82" y="108" width="116" height="118" rx="34" fill="#F6C9A6" />
          <Face iris="#3B2314" nose="#D9926E" />
          <Grin isSpeaking={isSpeaking} lip="#D9705E" />
          <path d="M80 146 C74 82, 206 82, 200 146 L196 128 Q182 134 170 126 Q156 134 140 126 Q124 134 110 126 Q98 134 84 128 Z" fill="#26211F" />
          <path d="M82 128 Q72 200 78 300 L102 300 Q92 210 96 132 Z" fill="#26211F" />
          <path d="M198 128 Q208 200 202 300 L178 300 Q188 210 184 132 Z" fill="#26211F" />
          <path d="M112 96 Q134 88 158 94" stroke="#4A4140" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    )
  }

  // Annabella: long waves, dark at the root with caramel lengths, a black blazer and a red clover.
  if (who === 'annabella') {
    return (
      <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
        <rect width="280" height="320" fill="#DDF4FF" />
        <g className={isSpeaking ? 'duo-talk' : ''}>
          <WavesBack root="#5A3A28" ends="#B97A45" />
          <path d="M60 320 L82 246 Q140 236 198 246 L220 320 Z" fill="#232129" />
          <path d="M112 244 L140 300 L168 244 Z" fill="#F4EBDD" />
          <rect x="112" y="214" width="56" height="34" rx="12" fill="#F3C5A0" />
          <path d="M112 236 Q140 252 168 236" stroke="#E2AC84" strokeWidth="3" strokeLinecap="round" />
          <path d="M116 246 Q140 274 164 246" stroke="#D8AE5A" strokeWidth="2.5" fill="none" />
          <g fill="#C8202F">
            <circle cx="136" cy="268" r="4.5" />
            <circle cx="144" cy="268" r="4.5" />
            <circle cx="136" cy="276" r="4.5" />
            <circle cx="144" cy="276" r="4.5" />
          </g>
          <rect x="82" y="108" width="116" height="118" rx="34" fill="#F3C5A0" />
          <Face iris="#4A2E1F" nose="#D58C68" />
          <path d="M104 140 L98 134 M106 134 L102 126" stroke="#2A1A12" strokeWidth="3" strokeLinecap="round" />
          <path d="M176 140 L182 134 M174 134 L178 126" stroke="#2A1A12" strokeWidth="3" strokeLinecap="round" />
          <Grin isSpeaking={isSpeaking} lip="#C8505A" />
          <WavesFront root="#5A3A28" ends="#B97A45" />
        </g>
      </svg>
    )
  }

  // Ansu: short dark hair with a heavy fringe, a dark jacket with a fleece collar, headphones round the neck.
  if (who === 'ansu') {
    return (
      <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
        <rect width="280" height="320" fill="#F3E3FF" />
        <g className={isSpeaking ? 'duo-talk' : ''}>
          <path d="M60 320 L82 244 Q140 234 198 244 L220 320 Z" fill="#1F2633" />
          <path d="M84 244 Q100 232 118 240 L110 286 Q92 270 84 244 Z" fill="#33302E" />
          <path d="M196 244 Q180 232 162 240 L170 286 Q188 270 196 244 Z" fill="#33302E" />
          <path d="M116 244 L164 244 L160 320 L120 320 Z" fill="#F4F4F4" />
          <rect x="112" y="212" width="56" height="34" rx="12" fill="#EFC3A0" />
          <circle cx="76" cy="166" r="18" fill="#EFC3A0" />
          <circle cx="204" cy="166" r="18" fill="#EFC3A0" />
          <rect x="82" y="108" width="116" height="118" rx="34" fill="#EFC3A0" />
          <Face iris="#2A1C14" nose="#D08C68" />
          {isSpeaking ? (
            <ellipse cx="140" cy="200" rx="9" ry="10" fill="#6E261E">
              <animate attributeName="ry" values="4;11;5;10;4" dur="0.22s" repeatCount="indefinite" />
            </ellipse>
          ) : (
            <path d="M128 200 Q140 206 152 199" stroke="#B5664F" strokeWidth="5" strokeLinecap="round" fill="none" />
          )}
          <path d="M74 158 C58 60, 222 60, 206 158 L200 132 Q188 140 176 128 Q162 142 148 128 Q132 142 118 128 Q104 140 90 130 L82 158 Z" fill="#1E1B1D" />
          <path d="M86 236 Q140 268 194 236" stroke="#D2D4D8" strokeWidth="9" strokeLinecap="round" fill="none" />
          <rect x="66" y="220" width="40" height="48" rx="18" fill="#E3E5E8" />
          <rect x="174" y="220" width="40" height="48" rx="18" fill="#E3E5E8" />
          <rect x="76" y="230" width="20" height="28" rx="10" fill="#C3C6CB" />
          <rect x="184" y="230" width="20" height="28" rx="10" fill="#C3C6CB" />
        </g>
      </svg>
    )
  }

  // Elisa: long dark waves warming to auburn, a black blazer over a white blouse, small hoops.
  return (
    <svg className="avatar-art" viewBox="0 0 280 320" fill="none">
      <rect width="280" height="320" fill="#FFEBCC" />
      <g className={isSpeaking ? 'duo-talk' : ''}>
        <WavesBack root="#3B241A" ends="#7C3F26" />
        <path d="M60 320 L82 246 Q140 236 198 246 L220 320 Z" fill="#1E1D22" />
        <path d="M110 244 L140 306 L170 244 Z" fill="#FFFFFF" />
        <path d="M112 246 Q122 262 132 250 Q140 266 148 250 Q158 262 168 246" stroke="#E8E8E8" strokeWidth="3" fill="none" />
        <rect x="112" y="214" width="56" height="34" rx="12" fill="#ECBC98" />
        <path d="M112 236 Q140 252 168 236" stroke="#DCA47E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="76" cy="186" r="9" stroke="#E2C27A" strokeWidth="3" />
        <circle cx="204" cy="186" r="9" stroke="#E2C27A" strokeWidth="3" />
        <rect x="82" y="108" width="116" height="118" rx="34" fill="#ECBC98" />
        <Face iris="#3B2314" nose="#CF8664" />
        {isSpeaking ? (
          <ellipse cx="140" cy="200" rx="9" ry="10" fill="#6E261E">
            <animate attributeName="ry" values="4;11;5;10;4" dur="0.22s" repeatCount="indefinite" />
          </ellipse>
        ) : (
          <path d="M124 196 Q140 210 156 196 Q140 202 124 196 Z" fill="#B8343C" stroke="#B8343C" strokeWidth="5" strokeLinejoin="round" />
        )}
        <WavesFront root="#3B241A" ends="#7C3F26" />
      </g>
    </svg>
  )
}
