/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */
import React from 'react'

// Compact SVG previews for the avatar grid. Each matches the feel of the
// canvas-drawn character without pulling in bitmap assets.
export function AvatarPreview({ id, size = 72 }) {
  switch (id) {
    case 'bumps':  return <BumpsSVG size={size} />
    case 'error7': return <ErrorSVG size={size} />
    case 'bark':   return <BarkSVG size={size} />
    case 'gladys': return <GladysSVG size={size} />
    case 'gus':    return <GusSVG size={size} />
    default:       return null
  }
}

function BumpsSVG({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-label="Sir Bumps-a-Lot">
      <circle cx="36" cy="40" r="26" fill="rgba(200,230,255,0.35)" stroke="#fff" strokeWidth="2" />
      <rect x="26" y="34" width="20" height="18" rx="4" fill="#C8CCD4" stroke="#5a5d63" />
      <rect x="27" y="22" width="18" height="14" rx="5" fill="#B0B4BB" stroke="#5a5d63" />
      <rect x="29" y="28" width="14" height="3" fill="#1a1a1a" />
      <path d="M36 22 Q46 14 44 28 Q40 26 36 22 Z" fill="#E53935" />
      <circle cx="28" cy="28" r="3" fill="rgba(255,255,255,0.8)" />
    </svg>
  )
}

function ErrorSVG({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-label="Error-7">
      <rect x="22" y="34" width="28" height="22" rx="3" fill="#D7D2C2" stroke="#2a2a2a" />
      <rect x="20" y="14" width="32" height="20" rx="3" fill="#CCC7B5" stroke="#2a2a2a" />
      <rect x="24" y="18" width="24" height="12" fill="#0a2a0a" />
      <text x="36" y="28" textAnchor="middle" fontFamily="Courier New, monospace" fontSize="10" fontWeight="bold" fill="#39FF14">E-7</text>
      <line x1="46" y1="14" x2="52" y2="6" stroke="#555" strokeWidth="1.5" />
      <circle cx="52" cy="5" r="2" fill="#555" />
      <line x1="22" y1="40" x2="14" y2="50" stroke="#ff5a5a" strokeWidth="1.5" />
      <line x1="28" y1="56" x2="26" y2="64" stroke="#7a7565" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="56" x2="46" y2="64" stroke="#7a7565" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function BarkSVG({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-label="Bark Kent">
      <path d="M22 32 Q12 40 18 56 L32 50 L32 30 Z" fill="#C62828" stroke="#7a1a1a" />
      <rect x="20" y="34" width="30" height="20" rx="8" fill="#E8B26B" stroke="#8a5a20" />
      <ellipse cx="42" cy="24" rx="14" ry="11" fill="#F2C07C" stroke="#8a5a20" />
      <ellipse cx="52" cy="28" rx="6" ry="4" fill="#E8B26B" stroke="#8a5a20" />
      <circle cx="56" cy="26" r="1.6" fill="#1a1a1a" />
      <ellipse cx="55" cy="32" rx="2.2" ry="3" fill="#ff7a9a" />
      <ellipse cx="32" cy="18" rx="4" ry="7" fill="#C88A3A" stroke="#8a5a20" />
      <rect x="34" y="22" width="7" height="5" fill="none" stroke="#1a1a1a" strokeWidth="1.6" />
      <rect x="43" y="22" width="7" height="5" fill="none" stroke="#1a1a1a" strokeWidth="1.6" />
      <line x1="41" y1="24.5" x2="43" y2="24.5" stroke="#1a1a1a" strokeWidth="1.6" />
      <circle cx="37.5" cy="24.5" r="0.9" fill="#1a1a1a" />
      <circle cx="46.5" cy="24.5" r="0.9" fill="#1a1a1a" />
    </svg>
  )
}

function GladysSVG({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-label="Granny Nitro Gladys">
      <rect x="22" y="28" width="28" height="26" rx="4" fill="#6D8FB8" stroke="#2a3a55" />
      <circle cx="28" cy="36" r="1.6" fill="#FF9F43" />
      <circle cx="36" cy="42" r="1.6" fill="#FF9F43" />
      <circle cx="44" cy="36" r="1.6" fill="#FF9F43" />
      <circle cx="36" cy="20" r="10" fill="#F2D3B0" stroke="#8a6a4a" />
      <circle cx="36" cy="12" r="6" fill="#E8E8E8" stroke="#8a6a4a" />
      <circle cx="32" cy="22" r="2.6" fill="none" stroke="#fff" strokeWidth="1.4" />
      <circle cx="40" cy="22" r="2.6" fill="none" stroke="#fff" strokeWidth="1.4" />
      <line x1="34.6" y1="22" x2="37.4" y2="22" stroke="#fff" strokeWidth="1.4" />
      <rect x="24" y="54" width="10" height="9" rx="2" fill="#FFD23F" stroke="#8a6a00" />
      <rect x="38" y="54" width="10" height="9" rx="2" fill="#FFD23F" stroke="#8a6a00" />
      <path d="M26 63 L29 68 L32 63 Z" fill="#FF6B35" />
      <path d="M40 63 L43 68 L46 63 Z" fill="#FF6B35" />
    </svg>
  )
}

function GusSVG({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-label="Gus the Gas Cat">
      <ellipse cx="36" cy="44" rx="20" ry="17" fill="#E67E22" stroke="#7a3a10" />
      <line x1="20" y1="32" x2="24" y2="36" stroke="#B85A1A" strokeWidth="1.6" />
      <line x1="28" y1="30" x2="32" y2="34" stroke="#B85A1A" strokeWidth="1.6" />
      <line x1="40" y1="32" x2="44" y2="36" stroke="#B85A1A" strokeWidth="1.6" />
      <ellipse cx="36" cy="26" rx="16" ry="13" fill="#E67E22" stroke="#7a3a10" />
      <polygon points="22,20 26,10 30,20" fill="#B85A1A" />
      <polygon points="42,20 46,10 50,20" fill="#B85A1A" />
      <circle cx="28" cy="30" r="3.6" fill="#F2C08A" />
      <circle cx="44" cy="30" r="3.6" fill="#F2C08A" />
      <circle cx="30" cy="26" r="1.4" fill="#1a1a1a" />
      <circle cx="42" cy="26" r="1.4" fill="#1a1a1a" />
      <polygon points="36,30 34,33 38,33" fill="#ff9a9a" />
      <path d="M30 34 Q36 32 42 34" fill="none" stroke="#5a2a2a" strokeWidth="1.3" />
      <circle cx="12" cy="58" r="6" fill="rgba(124,252,0,0.55)" />
      <circle cx="6" cy="52" r="4" fill="rgba(124,252,0,0.4)" />
    </svg>
  )
}
