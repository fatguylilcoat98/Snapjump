/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */

export const CANVAS_W = 800
export const CANVAS_H = 450
export const GRAVITY = 0.55
export const JUMP_FORCE = -13
export const PLAYER_SPEED = 4.5
export const PLAYER_W = 36
export const PLAYER_H = 44
export const INVINCIBLE_FRAMES = 90
export const TOTAL_LIVES = 3

export const LEVELS = [
  {
    bg: '#1a1a2e',
    startX: 40, startY: 360,
    exitX: 730, exitY: 70,
    platforms: [
      { x: 0,   y: 410, w: 180, h: 40 },
      { x: 220, y: 360, w: 140, h: 24 },
      { x: 400, y: 300, w: 140, h: 24 },
      { x: 580, y: 230, w: 140, h: 24 },
      { x: 680, y: 130, w: 110, h: 24 },
    ],
    enemies: [
      { x: 240, y: 336, minX: 220, maxX: 340, speed: 1.2 },
    ],
    coins: [
      { x: 270, y: 320 },
      { x: 450, y: 260 },
      { x: 620, y: 190 },
    ],
  },
  {
    bg: '#0d1b2a',
    startX: 30, startY: 360,
    exitX: 740, exitY: 60,
    platforms: [
      { x: 0,   y: 410, w: 140, h: 40 },
      { x: 190, y: 350, w: 110, h: 22 },
      { x: 340, y: 290, w: 110, h: 22 },
      { x: 170, y: 220, w: 110, h: 22 },
      { x: 440, y: 180, w: 110, h: 22 },
      { x: 640, y: 120, w: 140, h: 22 },
    ],
    enemies: [
      { x: 210, y: 326, minX: 190, maxX: 290, speed: 1.8 },
      { x: 470, y: 156, minX: 440, maxX: 540, speed: 2.2 },
    ],
    coins: [
      { x: 230, y: 310 },
      { x: 390, y: 250 },
      { x: 220, y: 180 },
      { x: 490, y: 140 },
    ],
  },
  {
    bg: '#10002b',
    startX: 20, startY: 370,
    exitX: 750, exitY: 60,
    platforms: [
      { x: 0,   y: 420, w: 110, h: 30 },
      { x: 150, y: 360, w: 90,  h: 20 },
      { x: 280, y: 300, w: 90,  h: 20 },
      { x: 420, y: 260, w: 80,  h: 20 },
      { x: 560, y: 220, w: 80,  h: 20 },
      { x: 370, y: 160, w: 80,  h: 20 },
      { x: 640, y: 120, w: 130, h: 20 },
    ],
    enemies: [
      { x: 170, y: 336, minX: 150, maxX: 230, speed: 2 },
      { x: 300, y: 276, minX: 280, maxX: 360, speed: 2.5 },
      { x: 580, y: 196, minX: 560, maxX: 630, speed: 3 },
    ],
    coins: [
      { x: 180, y: 320 },
      { x: 310, y: 260 },
      { x: 450, y: 220 },
      { x: 400, y: 120 },
      { x: 680, y: 80 },
    ],
  },
  {
    bg: '#1a0000',
    startX: 20, startY: 370,
    exitX: 750, exitY: 50,
    platforms: [
      { x: 0,   y: 420, w: 90,  h: 30 },
      { x: 130, y: 370, w: 70,  h: 18 },
      { x: 240, y: 320, w: 70,  h: 18 },
      { x: 360, y: 270, w: 70,  h: 18 },
      { x: 490, y: 230, w: 70,  h: 18 },
      { x: 320, y: 170, w: 70,  h: 18 },
      { x: 620, y: 110, w: 160, h: 18 },
    ],
    enemies: [
      { x: 150, y: 348, minX: 130, maxX: 200, speed: 2.5 },
      { x: 260, y: 298, minX: 240, maxX: 310, speed: 3 },
      { x: 380, y: 248, minX: 360, maxX: 430, speed: 3.5 },
      { x: 510, y: 208, minX: 490, maxX: 560, speed: 4 },
    ],
    coins: [
      { x: 155, y: 340 },
      { x: 270, y: 290 },
      { x: 390, y: 240 },
      { x: 520, y: 200 },
      { x: 350, y: 140 },
      { x: 700, y: 70 },
    ],
  },
  {
    bg: '#000000',
    startX: 20, startY: 380,
    exitX: 760, exitY: 40,
    platforms: [
      { x: 0,   y: 420, w: 80,  h: 30 },
      { x: 110, y: 370, w: 60,  h: 16 },
      { x: 200, y: 320, w: 60,  h: 16 },
      { x: 300, y: 270, w: 60,  h: 16 },
      { x: 180, y: 220, w: 60,  h: 16 },
      { x: 380, y: 180, w: 60,  h: 16 },
      { x: 500, y: 130, w: 60,  h: 16 },
      { x: 650, y: 80,  w: 140, h: 16 },
    ],
    enemies: [
      { x: 120, y: 348, minX: 110, maxX: 170, speed: 3 },
      { x: 210, y: 298, minX: 200, maxX: 260, speed: 3.5 },
      { x: 310, y: 248, minX: 300, maxX: 360, speed: 4 },
      { x: 390, y: 158, minX: 380, maxX: 440, speed: 4.5 },
      { x: 510, y: 108, minX: 500, maxX: 560, speed: 5 },
    ],
    coins: [
      { x: 130, y: 340 },
      { x: 220, y: 290 },
      { x: 320, y: 240 },
      { x: 200, y: 190 },
      { x: 400, y: 150 },
      { x: 520, y: 100 },
      { x: 700, y: 50 },
    ],
  },
]
