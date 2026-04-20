/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */

// 5 custom characters. body/accent/hat are kept as a generic color palette
// so the HUD / avatar grid / themed borders all still work, while each
// character gets a bespoke canvas render in draw.js.
export const AVATARS = [
  {
    id: 'bumps',
    name: 'Sir Bumps-a-Lot',
    tagline: 'The Hamster Ball Knight',
    body: '#C8CCD4',   // armor silver
    accent: '#E53935', // plume red
    hat: '#8E9297',    // dark steel
  },
  {
    id: 'error7',
    name: 'Error-7',
    tagline: 'The Always-Unstable Bot',
    body: '#D7D2C2',   // beige plastic
    accent: '#39FF14', // CRT green
    hat: '#4A4A4A',    // monitor bezel
  },
  {
    id: 'bark',
    name: 'Bark Kent',
    tagline: 'The Seriously Focused Canine',
    body: '#E8B26B',   // golden fur
    accent: '#C62828', // cape red
    hat: '#1A1A1A',    // glasses black
  },
  {
    id: 'gladys',
    name: 'Granny Nitro Gladys',
    tagline: 'The Jet-Boots Grandma',
    body: '#6D8FB8',   // floral dress blue
    accent: '#FFD23F', // nitro yellow
    hat: '#E8E8E8',    // white bun
  },
  {
    id: 'gus',
    name: 'Gus the Gas Cat',
    tagline: 'The Biogas Powered Cat',
    body: '#E67E22',   // orange tabby
    accent: '#7CFC00', // biogas green
    hat: '#B85A1A',    // tabby stripes
  },
]

export const AVATAR_BY_ID = Object.fromEntries(AVATARS.map((a) => [a.id, a]))
