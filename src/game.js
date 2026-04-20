/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */
import {
  CANVAS_W, CANVAS_H, GRAVITY, JUMP_FORCE, PLAYER_SPEED,
  PLAYER_W, PLAYER_H, INVINCIBLE_FRAMES, LEVELS,
} from './constants.js'

export function buildInitialState(levelIdx) {
  const lvl = LEVELS[levelIdx]
  return {
    player: {
      x: lvl.startX, y: lvl.startY,
      vx: 0, vy: 0,
      facing: 1,
      onGround: false,
      inv: 0,
    },
    enemies: lvl.enemies.map((e) => ({ ...e, dir: 1 })),
    coins: lvl.coins.map((c) => ({ ...c, taken: false })),
  }
}

export function stepPhysics(state, input, levelIdx, onDeath, onWin, onCoin) {
  const lvl = LEVELS[levelIdx]
  const p = state.player

  // horizontal input
  if (input.left && !input.right) { p.vx = -PLAYER_SPEED; p.facing = -1 }
  else if (input.right && !input.left) { p.vx = PLAYER_SPEED; p.facing = 1 }
  else { p.vx = 0 }

  if (input.jump && p.onGround) {
    p.vy = JUMP_FORCE
    p.onGround = false
  }

  // gravity
  p.vy += GRAVITY
  if (p.vy > 14) p.vy = 14

  // move x, bound to canvas
  p.x += p.vx
  if (p.x < 0) p.x = 0
  if (p.x + PLAYER_W > CANVAS_W) p.x = CANVAS_W - PLAYER_W

  // move y + collide with platforms
  p.y += p.vy
  p.onGround = false
  for (const pl of lvl.platforms) {
    if (p.x + PLAYER_W <= pl.x || p.x >= pl.x + pl.w) continue
    if (p.vy >= 0 && p.y + PLAYER_H > pl.y && p.y + PLAYER_H - p.vy <= pl.y + 1) {
      p.y = pl.y - PLAYER_H
      p.vy = 0
      p.onGround = true
    } else if (p.vy < 0 && p.y < pl.y + pl.h && p.y - p.vy >= pl.y + pl.h - 1) {
      p.y = pl.y + pl.h
      p.vy = 0
    }
  }

  // fall off bottom
  if (p.y > CANVAS_H + 40) {
    onDeath()
    return
  }

  // invincibility tick
  if (p.inv > 0) p.inv -= 1

  // enemies patrol
  for (const e of state.enemies) {
    e.x += e.speed * e.dir
    if (e.x <= e.minX) { e.x = e.minX; e.dir = 1 }
    if (e.x >= e.maxX) { e.x = e.maxX; e.dir = -1 }
    // collision (36x36 box)
    if (p.inv === 0 && boxOverlap(p.x, p.y, PLAYER_W, PLAYER_H, e.x, e.y, 36, 36)) {
      onDeath()
      return
    }
  }

  // coins
  for (const c of state.coins) {
    if (c.taken) continue
    if (boxOverlap(p.x, p.y, PLAYER_W, PLAYER_H, c.x, c.y, 20, 20)) {
      c.taken = true
      onCoin()
    }
  }

  // exit
  if (boxOverlap(p.x, p.y, PLAYER_W, PLAYER_H, lvl.exitX, lvl.exitY, 44, 44)) {
    onWin()
  }
}

export function respawn(state, levelIdx) {
  const lvl = LEVELS[levelIdx]
  state.player.x = lvl.startX
  state.player.y = lvl.startY
  state.player.vx = 0
  state.player.vy = 0
  state.player.onGround = false
  state.player.inv = INVINCIBLE_FRAMES
}

function boxOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by
}

export function makeStars() {
  const stars = []
  for (let i = 0; i < 60; i++) {
    stars.push({
      x: Math.random() * CANVAS_W,
      y: Math.random() * CANVAS_H,
      vx: -(0.2 + Math.random() * 0.4),
      a: 0.3 + Math.random() * 0.6,
    })
  }
  return stars
}
