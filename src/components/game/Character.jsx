import { useId } from 'react'
import { getCharacter } from '../../characters'
import { useFocusMode } from '../../context/FocusModeContext'

export default function Character({ mood = 'idle', size = 'md', variant }) {
  const { isSerious } = useFocusMode()
  const ch = getCharacter(variant)
  const rawId = useId()
  const uid = rawId.replace(/:/g, '')

  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-28 h-28',
  }

  const animClass = isSerious
    ? ''
    : mood === 'happy' || mood === 'excited'
      ? 'animate-bounce-short'
      : mood === 'celebrate'
        ? 'animate-wiggle'
        : mood === 'sad'
          ? 'animate-shake'
          : 'animate-float'

  const isPositive = mood === 'happy' || mood === 'excited' || mood === 'celebrate'

  const bodyGradId = `c3d_body_${uid}`
  const rimGradId = `c3d_rim_${uid}`
  const glossGradId = `c3d_gloss_${uid}`
  const accGradId = `c3d_acc_${uid}`
  const crownGradId = `c3d_crown_${uid}`
  const shadowGradId = `c3d_shd_${uid}`
  const cheekGradId = `c3d_chk_${uid}`
  const eyeGradId = `c3d_eye_${uid}`

  return (
    <div className={`relative ${sizeMap[size] || sizeMap.md} ${animClass} flex-shrink-0 select-none`}>
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible drop-shadow-md">
        <defs>
          {/* 5-stop 3D sphere shading */}
          <radialGradient id={bodyGradId} cx="34%" cy="26%" r="72%" fx="30%" fy="22%">
            <stop offset="0%" stopColor={ch.highlight} />
            <stop offset="22%" stopColor={ch.body1} />
            <stop offset="68%" stopColor={ch.body2} />
            <stop offset="90%" stopColor={ch.deep} />
            <stop offset="100%" stopColor={ch.rim} stopOpacity="0.95" />
          </radialGradient>

          {/* Subtle bottom-right ambient bounce rim */}
          <radialGradient id={rimGradId} cx="68%" cy="72%" r="55%">
            <stop offset="55%" stopColor="transparent" />
            <stop offset="88%" stopColor={ch.rim} stopOpacity="0.28" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Glassy top-left specular */}
          <linearGradient id={glossGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Accent 3D gradient */}
          <radialGradient id={accGradId} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="30%" stopColor={ch.accent} />
            <stop offset="100%" stopColor={ch.accentDark} />
          </radialGradient>

          {/* Gold crown 3D gradient */}
          <linearGradient id={crownGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="45%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Ground drop shadow */}
          <radialGradient id={shadowGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.34" />
            <stop offset="70%" stopColor="#0f172a" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          {/* Rosy cheek radial */}
          <radialGradient id={cheekGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={ch.cheek} stopOpacity="0.65" />
            <stop offset="100%" stopColor={ch.cheek} stopOpacity="0" />
          </radialGradient>

          {/* Glossy eye gradient */}
          <radialGradient id={eyeGradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="60" cy="107" rx="34" ry="8" fill={`url(#${shadowGradId})`} />

        {/* === 3D ACCESSORIES (behind/top) === */}
        {ch.accessory === 'antenna' && (
          <g>
            {/* Side pods */}
            <circle cx="21" cy="64" r="9" fill={`url(#${bodyGradId})`} />
            <circle cx="99" cy="64" r="9" fill={`url(#${bodyGradId})`} />
            {/* Antenna stem + glowing orb */}
            <path d="M60 25 Q62 15 60 11" stroke={ch.deep} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="60" cy="10" r="7.5" fill={`url(#${accGradId})`} />
            <ellipse cx="57.5" cy="7.5" rx="2.5" ry="1.5" fill="white" opacity="0.85" />
          </g>
        )}

        {ch.accessory === 'ears' && (
          <g>
            {/* Left rounded cat ear */}
            <path d="M26 42 Q18 14 44 26 Z" fill={`url(#${bodyGradId})`} stroke={ch.deep} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M29 37 Q24 22 40 28 Z" fill={`url(#${accGradId})`} opacity="0.85" />
            {/* Right rounded cat ear */}
            <path d="M94 42 Q102 14 76 26 Z" fill={`url(#${bodyGradId})`} stroke={ch.deep} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M91 37 Q96 22 80 28 Z" fill={`url(#${accGradId})`} opacity="0.85" />
          </g>
        )}

        {ch.accessory === 'sprout' && (
          <g>
            <path d="M60 27 Q59 15 60 10" stroke="#15803d" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M60 14 Q42 2 39 16 Q49 24 60 16 Z" fill={`url(#${accGradId})`} />
            <path d="M60 14 Q78 2 81 16 Q71 24 60 16 Z" fill={`url(#${accGradId})`} />
            <ellipse cx="47" cy="11" rx="4" ry="1.8" transform="rotate(-18 47 11)" fill="white" opacity="0.55" />
          </g>
        )}

        {ch.accessory === 'star' && (
          <g>
            <path d="M60 26 L60 17" stroke={ch.deep} strokeWidth="3.5" strokeLinecap="round" />
            <polygon
              points="60,2 63.8,9.8 72.4,11 66.2,17 67.6,25.5 60,21.5 52.4,25.5 53.8,17 47.6,11 56.2,9.8"
              fill={`url(#${accGradId})`}
              stroke={ch.accentDark}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        )}

        {ch.accessory === 'fox' && (
          <g>
            {/* Pointed 3D fox ears */}
            <path d="M25 44 L22 12 L48 28 Z" fill={`url(#${bodyGradId})`} stroke={ch.deep} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M28 38 L26 20 L42 29 Z" fill="#fef3c7" opacity="0.9" />
            <path d="M95 44 L98 12 L72 28 Z" fill={`url(#${bodyGradId})`} stroke={ch.deep} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M92 38 L94 20 L78 29 Z" fill="#fef3c7" opacity="0.9" />
          </g>
        )}

        {ch.accessory === 'headphones' && (
          <g>
            <path d="M21 58 C21 24 99 24 99 58" fill="none" stroke={`url(#${accGradId})`} strokeWidth="6.5" strokeLinecap="round" />
            <rect x="13" y="49" width="13" height="24" rx="6.5" fill={`url(#${accGradId})`} stroke={ch.accentDark} strokeWidth="1.2" />
            <rect x="94" y="49" width="13" height="24" rx="6.5" fill={`url(#${accGradId})`} stroke={ch.accentDark} strokeWidth="1.2" />
            <ellipse cx="17" cy="55" rx="2" ry="5" fill="white" opacity="0.6" />
            <ellipse cx="98" cy="55" rx="2" ry="5" fill="white" opacity="0.6" />
          </g>
        )}

        {/* === 3D FEET / PAWS === */}
        <ellipse cx="42" cy="98" rx="11" ry="7" fill={`url(#${bodyGradId})`} />
        <ellipse cx="78" cy="98" rx="11" ry="7" fill={`url(#${bodyGradId})`} />

        {/* === MAIN 3D SPHERE BODY === */}
        <circle cx="60" cy="62" r="38" fill={`url(#${bodyGradId})`} />
        <circle cx="60" cy="62" r="38" fill={`url(#${rimGradId})`} />
        <circle cx="60" cy="62" r="38" fill="none" stroke={ch.deep} strokeOpacity="0.22" strokeWidth="1.5" />

        {/* === GLASSY SPECULAR HIGHLIGHT === */}
        <ellipse
          cx="43"
          cy="39"
          rx="17"
          ry="9"
          transform="rotate(-28 43 39)"
          fill={`url(#${glossGradId})`}
        />
        <circle cx="29" cy="48" r="3.2" fill="white" opacity="0.55" />

        {/* === CELEBRATE MINI 3D CROWN === */}
        {mood === 'celebrate' && (
          <g transform="translate(60, 21) rotate(-8)">
            <path
              d="M-14 6 L-16 -7 L-7 0 L0 -10 L7 0 L16 -7 L14 6 Z"
              fill={`url(#${crownGradId})`}
              stroke="#92400e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-10" r="2.2" fill="#fef08a" />
            <circle cx="-15" cy="-7" r="1.8" fill="#fef08a" />
            <circle cx="15" cy="-7" r="1.8" fill="#fef08a" />
          </g>
        )}

        {/* === CHEEKS === */}
        <circle cx="35" cy="70" r={isPositive ? 8 : 6} fill={`url(#${cheekGradId})`} />
        <circle cx="85" cy="70" r={isPositive ? 8 : 6} fill={`url(#${cheekGradId})`} />

        {/* === EXPRESSIVE 3D EYES === */}
        {mood === 'excited' ? (
          <g>
            {/* Star Eyes */}
            <polygon
              points="44,48 46.5,53.2 52.2,54 48,58 49,63.6 44,61 39,63.6 40,58 35.8,54 41.5,53.2"
              fill="#fde047"
              stroke="#92400e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <polygon
              points="76,48 78.5,53.2 84.2,54 80,58 81,63.6 76,61 71,63.6 72,58 67.8,54 73.5,53.2"
              fill="#fde047"
              stroke="#92400e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <g>
            {/* Soft eye-socket indentation */}
            <ellipse cx="44" cy="58.5" rx="8" ry="9.5" fill={ch.deep} opacity="0.16" />
            <ellipse cx="76" cy="58.5" rx="8" ry="9.5" fill={ch.deep} opacity="0.16" />

            {/* Glossy eyes */}
            <ellipse cx="44" cy="57.5" rx="7" ry="8.8" fill={`url(#${eyeGradId})`} />
            <ellipse cx="76" cy="57.5" rx="7" ry="8.8" fill={`url(#${eyeGradId})`} />

            {/* Primary & secondary catchlights */}
            <circle cx="41.5" cy="54" r="2.7" fill="white" />
            <circle cx="73.5" cy="54" r="2.7" fill="white" />
            <circle cx="46.5" cy="60.5" r="1.2" fill="white" opacity="0.75" />
            <circle cx="78.5" cy="60.5" r="1.2" fill="white" opacity="0.75" />
          </g>
        )}

        {/* Sad worried eyebrows & sweatdrop */}
        {mood === 'sad' && (
          <g>
            <path d="M36 46 Q43 44 49 48" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M84 46 Q77 44 71 48" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M89 47 Q94 55 89 58 Q84 55 89 47 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
          </g>
        )}

        {/* === EXPRESSIVE MOUTH === */}
        {mood === 'happy' || mood === 'excited' || mood === 'celebrate' ? (
          <g>
            <path
              d="M49 72 Q60 85 71 72 Z"
              fill="#0f172a"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M54 76 Q60 81 66 76 Q60 83 54 76 Z" fill="#fb7185" />
          </g>
        ) : mood === 'sad' ? (
          <path
            d="M52 79 Q60 72 68 79"
            fill="none"
            stroke="#0f172a"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M51 73 Q60 80 69 73"
            fill="none"
            stroke="#0f172a"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  )
}
