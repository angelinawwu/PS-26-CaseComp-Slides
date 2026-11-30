/*
 * The characters from the Duolingo Duos prototype, so the slides and the live
 * demo show the same people: Lily, the AI partner (drawn, from connect/src/App.jsx),
 * and the ten avatars a learner can call as (the prototype's portraits, by the
 * same preset numbers). Keep them in step with the prototype.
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


/** Each portrait's own background (the prototype's AVATAR_BG), so a tile of any shape blends into the art. */
const AVATAR_BG = ['#FDF1B0', '#4B4B4B', '#EFE1FC', '#8B6AC7', '#C564A4', '#3660A8', '#FDF1B0', '#D2FBE8', '#E5E5E5', '#8B6AC7']

/** One of the ten learner avatars (public/assets/avatars, copied from the prototype's public/avatars). */
export function PeerAvatar({ preset = 0 }: { preset?: number; isSpeaking?: boolean }) {
  return <img className="avatar-art" src={`/assets/avatars/avatar-${preset}.webp`} alt="" draggable={false} style={{ objectFit: 'cover', background: AVATAR_BG[preset] }} />
}
