/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */
import { PLAYER_W, PLAYER_H } from './constants.js'
import { roundRect } from './drawWorld.js'

// Entry point: dispatch by avatar id.
export function drawPlayer(ctx, p, avatar, frame) {
  const flashing = p.inv > 0 && (frame >> 2) & 1
  if (flashing) {
    ctx.globalAlpha = 0.4
  }
  ctx.save()
  const cx = p.x + PLAYER_W / 2
  ctx.translate(cx, p.y)
  if (p.facing < 0) ctx.scale(-1, 1)
  ctx.translate(-PLAYER_W / 2, 0)
  const jumping = !p.onGround
  switch (avatar.id) {
    case 'bumps':  drawBumps(ctx, jumping, frame); break
    case 'error7': drawError7(ctx, jumping, frame); break
    case 'bark':   drawBark(ctx, jumping, frame); break
    case 'gladys': drawGladys(ctx, jumping, frame); break
    case 'gus':    drawGus(ctx, jumping, frame); break
    default:       drawGeneric(ctx, avatar, jumping, frame)
  }
  ctx.restore()
  ctx.globalAlpha = 1
}

// ---------- Sir Bumps-a-Lot ----------
function drawBumps(ctx, jumping, frame) {
  const bob = jumping ? 0 : Math.sin(frame * 0.2) * 1
  // clear hamster ball
  ctx.save()
  ctx.translate(PLAYER_W / 2, PLAYER_H / 2 + bob)
  ctx.fillStyle = 'rgba(200, 230, 255, 0.35)'
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(0, 0, 22, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // knight body inside
  ctx.fillStyle = '#C8CCD4'
  roundRect(ctx, -10, -4, 20, 18, 4)
  ctx.fill()
  ctx.strokeStyle = '#5a5d63'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // helmet
  ctx.fillStyle = '#B0B4BB'
  roundRect(ctx, -9, -16, 18, 14, 5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#1a1a1a'
  ctx.fillRect(-7, -10, 14, 3) // visor slit
  // red plume
  ctx.fillStyle = '#E53935'
  ctx.beginPath()
  ctx.moveTo(0, -17)
  ctx.quadraticCurveTo(8, -24, 6, -12)
  ctx.quadraticCurveTo(2, -14, 0, -17)
  ctx.fill()
  // legs (running when jumping)
  ctx.strokeStyle = '#6a6d73'
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  if (jumping) {
    ctx.beginPath(); ctx.moveTo(-5, 12); ctx.lineTo(-10, 18); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(5, 12); ctx.lineTo(10, 20); ctx.stroke()
  } else {
    const sw = Math.sin(frame * 0.3) * 3
    ctx.beginPath(); ctx.moveTo(-4, 12); ctx.lineTo(-5 + sw, 20); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(4, 12); ctx.lineTo(5 - sw, 20); ctx.stroke()
  }
  // shine on ball
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.beginPath()
  ctx.arc(-8, -10, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

// ---------- Error-7 ----------
function drawError7(ctx, jumping, frame) {
  // jitter offset when jumping ("digital fragmentation")
  const jx = jumping ? ((frame % 3) - 1) : 0
  const jy = jumping ? (((frame + 1) % 3) - 1) : 0
  ctx.save()
  ctx.translate(jx, jy)
  // body (beige box)
  ctx.fillStyle = '#D7D2C2'
  ctx.strokeStyle = '#2a2a2a'
  ctx.lineWidth = 1.5
  roundRect(ctx, 6, 16, 24, 20, 3)
  ctx.fill()
  ctx.stroke()
  // vent line
  ctx.strokeStyle = '#8a8578'
  ctx.beginPath()
  ctx.moveTo(10, 28); ctx.lineTo(26, 28)
  ctx.stroke()
  // CRT head
  ctx.fillStyle = '#CCC7B5'
  roundRect(ctx, 4, 0, 28, 18, 3)
  ctx.fill()
  ctx.strokeStyle = '#2a2a2a'
  ctx.stroke()
  // green screen
  ctx.fillStyle = '#0a2a0a'
  ctx.fillRect(8, 3, 20, 12)
  ctx.fillStyle = '#39FF14'
  ctx.font = 'bold 9px "Courier New", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('E-7', 18, 9)
  // antenna
  ctx.strokeStyle = '#555'
  ctx.lineWidth = 1.2
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(30, -6); ctx.stroke()
  ctx.fillStyle = '#555'
  ctx.beginPath(); ctx.arc(30, -7, 1.8, 0, Math.PI * 2); ctx.fill()
  // legs
  ctx.strokeStyle = '#7a7565'
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  if (jumping) {
    ctx.beginPath(); ctx.moveTo(13, 36); ctx.lineTo(9, 44); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(23, 36); ctx.lineTo(27, 44); ctx.stroke()
  } else {
    const sw = Math.sin(frame * 0.3) * 3
    ctx.beginPath(); ctx.moveTo(13, 36); ctx.lineTo(13 + sw, 44); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(23, 36); ctx.lineTo(23 - sw, 44); ctx.stroke()
  }
  // dangling sparking arm cable
  ctx.strokeStyle = '#ff5a5a'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(6, 22)
  ctx.quadraticCurveTo(0, 28 + Math.sin(frame * 0.2) * 2, -2, 34)
  ctx.stroke()
  ctx.restore()
  // glitch sparkles when jumping
  if (jumping) {
    ctx.fillStyle = '#39FF14'
    for (let i = 0; i < 4; i++) {
      const gx = (Math.sin(frame * 0.3 + i) * 14) + 18
      const gy = (Math.cos(frame * 0.4 + i) * 8) + 30
      ctx.fillRect(gx, gy, 2, 2)
    }
  }
}

// ---------- Bark Kent ----------
function drawBark(ctx, jumping, frame) {
  // cape (drawn first, behind body)
  ctx.fillStyle = '#C62828'
  ctx.beginPath()
  const capeFlap = Math.sin(frame * 0.25) * 2
  ctx.moveTo(4, 16)
  ctx.quadraticCurveTo(-6, 22 + capeFlap, -2, 34 + capeFlap)
  ctx.lineTo(10, 32)
  ctx.lineTo(10, 18)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = '#7a1a1a'
  ctx.lineWidth = 1
  ctx.stroke()
  // body (golden retriever)
  ctx.fillStyle = '#E8B26B'
  roundRect(ctx, 6, 18, 26, 18, 8)
  ctx.fill()
  ctx.strokeStyle = '#8a5a20'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // head
  ctx.fillStyle = '#F2C07C'
  ctx.beginPath()
  ctx.ellipse(20, 10, 13, 10, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // snout
  ctx.fillStyle = '#E8B26B'
  ctx.beginPath()
  ctx.ellipse(26, 13, 6, 4, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#1a1a1a'
  ctx.beginPath(); ctx.arc(29, 12, 1.6, 0, Math.PI * 2); ctx.fill()
  // tongue out
  ctx.fillStyle = '#ff7a9a'
  ctx.beginPath()
  ctx.ellipse(28, 16, 2.2, 3, 0, 0, Math.PI * 2)
  ctx.fill()
  // ear (floppy)
  ctx.fillStyle = '#C88A3A'
  ctx.beginPath()
  ctx.ellipse(12, 6, 4, 7, -0.4, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // Clark Kent glasses
  ctx.strokeStyle = '#1a1a1a'
  ctx.lineWidth = 1.6
  ctx.strokeRect(14, 7, 6, 5)
  ctx.strokeRect(22, 7, 6, 5)
  ctx.beginPath(); ctx.moveTo(20, 9.5); ctx.lineTo(22, 9.5); ctx.stroke()
  // eye dots
  ctx.fillStyle = '#1a1a1a'
  ctx.beginPath(); ctx.arc(17, 9.5, 0.9, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(25, 9.5, 0.9, 0, Math.PI * 2); ctx.fill()
  // tail
  ctx.strokeStyle = '#C88A3A'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(6, 22)
  ctx.quadraticCurveTo(-2, 18 + Math.sin(frame * 0.3) * 2, -4, 14)
  ctx.stroke()
  // legs
  ctx.strokeStyle = '#C88A3A'
  ctx.lineWidth = 3.5
  if (jumping) {
    ctx.beginPath(); ctx.moveTo(12, 36); ctx.lineTo(6, 40); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(26, 36); ctx.lineTo(32, 42); ctx.stroke()
  } else {
    const sw = Math.sin(frame * 0.3) * 3
    ctx.beginPath(); ctx.moveTo(12, 36); ctx.lineTo(12 + sw, 44); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(26, 36); ctx.lineTo(26 - sw, 44); ctx.stroke()
  }
}

// ---------- Granny Nitro Gladys ----------
function drawGladys(ctx, jumping, frame) {
  // dress (floral blue)
  ctx.fillStyle = '#6D8FB8'
  roundRect(ctx, 6, 16, 24, 22, 4)
  ctx.fill()
  ctx.strokeStyle = '#2a3a55'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // tiny orange flowers on dress
  ctx.fillStyle = '#FF9F43'
  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.arc(10 + i * 7, 22 + (i % 2) * 5, 1.6, 0, Math.PI * 2)
    ctx.fill()
  }
  // cardigan collar
  ctx.fillStyle = '#8A6F4E'
  ctx.fillRect(12, 16, 12, 4)
  // face
  ctx.fillStyle = '#F2D3B0'
  ctx.beginPath()
  ctx.arc(18, 10, 8, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // white bun
  ctx.fillStyle = '#E8E8E8'
  ctx.beginPath()
  ctx.arc(18, 4, 5.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // pearl glasses
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 1.4
  ctx.beginPath(); ctx.arc(15, 11, 2.2, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath(); ctx.arc(21, 11, 2.2, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(17.2, 11); ctx.lineTo(18.8, 11); ctx.stroke()
  ctx.fillStyle = '#1a1a1a'
  ctx.beginPath(); ctx.arc(15, 11, 0.8, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(21, 11, 0.8, 0, Math.PI * 2); ctx.fill()
  // stern mouth
  ctx.strokeStyle = '#7a3a3a'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(16, 15); ctx.lineTo(20, 15)
  ctx.stroke()
  // yellow nitro boots
  ctx.fillStyle = '#FFD23F'
  ctx.strokeStyle = '#8a6a00'
  ctx.lineWidth = 1.2
  roundRect(ctx, 8, 36, 9, 8, 2)
  ctx.fill(); ctx.stroke()
  roundRect(ctx, 19, 36, 9, 8, 2)
  ctx.fill(); ctx.stroke()
  // flame bursts below boots when jumping
  ctx.fillStyle = jumping ? '#FF6B35' : 'rgba(200,200,200,0.55)'
  ctx.beginPath()
  ctx.moveTo(10, 44); ctx.lineTo(12.5, 48 + Math.sin(frame * 0.4) * 2); ctx.lineTo(15, 44)
  ctx.closePath(); ctx.fill()
  ctx.beginPath()
  ctx.moveTo(21, 44); ctx.lineTo(23.5, 48 + Math.cos(frame * 0.4) * 2); ctx.lineTo(26, 44)
  ctx.closePath(); ctx.fill()
  // arms
  ctx.strokeStyle = '#F2D3B0'
  ctx.lineWidth = 3.5
  ctx.lineCap = 'round'
  ctx.beginPath(); ctx.moveTo(7, 22); ctx.lineTo(3, 28); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(29, 22); ctx.lineTo(33, 28); ctx.stroke()
}

// ---------- Gus the Gas Cat ----------
function drawGus(ctx, jumping, frame) {
  // round body
  ctx.fillStyle = '#E67E22'
  ctx.strokeStyle = '#7a3a10'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.ellipse(18, 26, 16, 14, 0, 0, Math.PI * 2)
  ctx.fill(); ctx.stroke()
  // tabby stripes
  ctx.strokeStyle = '#B85A1A'
  ctx.lineWidth = 1.5
  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.moveTo(6 + i * 6, 18); ctx.lineTo(10 + i * 6, 22)
    ctx.stroke()
  }
  // big scowling head
  ctx.fillStyle = '#E67E22'
  ctx.beginPath()
  ctx.ellipse(18, 12, 13, 11, 0, 0, Math.PI * 2)
  ctx.fill(); ctx.stroke()
  // ears
  ctx.fillStyle = '#B85A1A'
  ctx.beginPath()
  ctx.moveTo(8, 6); ctx.lineTo(12, 0); ctx.lineTo(14, 6); ctx.closePath(); ctx.fill()
  ctx.beginPath()
  ctx.moveTo(22, 6); ctx.lineTo(24, 0); ctx.lineTo(28, 6); ctx.closePath(); ctx.fill()
  // puffy cheeks
  ctx.fillStyle = '#F2C08A'
  ctx.beginPath(); ctx.arc(12, 15, 3.2, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(24, 15, 3.2, 0, Math.PI * 2); ctx.fill()
  // furrowed-brow eyes
  ctx.strokeStyle = '#1a1a1a'
  ctx.lineWidth = 1.4
  ctx.beginPath(); ctx.moveTo(11, 9); ctx.lineTo(15, 11); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(25, 9); ctx.lineTo(21, 11); ctx.stroke()
  ctx.fillStyle = '#1a1a1a'
  ctx.beginPath(); ctx.arc(14, 12, 1.2, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(22, 12, 1.2, 0, Math.PI * 2); ctx.fill()
  // nose
  ctx.fillStyle = '#ff9a9a'
  ctx.beginPath()
  ctx.moveTo(18, 14); ctx.lineTo(16.5, 15.5); ctx.lineTo(19.5, 15.5); ctx.closePath(); ctx.fill()
  // small scowl
  ctx.strokeStyle = '#5a2a2a'
  ctx.beginPath()
  ctx.moveTo(15, 17); ctx.quadraticCurveTo(18, 15.5, 21, 17)
  ctx.stroke()
  // legs
  ctx.fillStyle = '#E67E22'
  ctx.strokeStyle = '#7a3a10'
  if (jumping) {
    roundRect(ctx, 6, 36, 7, 8, 2); ctx.fill(); ctx.stroke()
    roundRect(ctx, 23, 38, 7, 7, 2); ctx.fill(); ctx.stroke()
  } else {
    const sw = Math.sin(frame * 0.25) * 1
    roundRect(ctx, 8, 37 + sw, 6, 7, 2); ctx.fill(); ctx.stroke()
    roundRect(ctx, 22, 37 - sw, 6, 7, 2); ctx.fill(); ctx.stroke()
  }
  // biogas puff behind / below
  const puffR = jumping ? 10 + Math.sin(frame * 0.5) * 2 : 5 + Math.sin(frame * 0.2) * 1
  ctx.fillStyle = 'rgba(124, 252, 0, 0.55)'
  ctx.beginPath()
  ctx.arc(0, jumping ? 40 : 34, puffR, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(124, 252, 0, 0.35)'
  ctx.beginPath()
  ctx.arc(-4, jumping ? 36 : 30, puffR * 0.7, 0, Math.PI * 2)
  ctx.fill()
  if (jumping) {
    ctx.fillStyle = 'rgba(124, 252, 0, 0.45)'
    ctx.beginPath()
    ctx.ellipse(18, 48, 16, 6, 0, 0, Math.PI * 2)
    ctx.fill()
  }
}

// Fallback (should not be used, but kept for safety).
function drawGeneric(ctx, avatar, jumping, frame) {
  ctx.fillStyle = avatar.body
  roundRect(ctx, 6, 14, 24, 24, 6)
  ctx.fill()
  ctx.fillStyle = '#F2D3B0'
  ctx.beginPath(); ctx.arc(18, 10, 8, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = avatar.hat
  roundRect(ctx, 10, 2, 16, 6, 2); ctx.fill()
  roundRect(ctx, 6, 6, 24, 3, 1); ctx.fill()
  ctx.fillStyle = '#1a1a1a'
  ctx.beginPath(); ctx.arc(15, 10, 1.2, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(21, 10, 1.2, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = '#1a1a1a'
  ctx.lineWidth = 1.2
  ctx.beginPath(); ctx.arc(18, 13, 2, 0, Math.PI); ctx.stroke()
  ctx.strokeStyle = avatar.accent
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  if (jumping) {
    ctx.beginPath(); ctx.moveTo(12, 36); ctx.lineTo(8, 44); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(24, 36); ctx.lineTo(28, 44); ctx.stroke()
  } else {
    const sw = Math.sin(frame * 0.3) * 3
    ctx.beginPath(); ctx.moveTo(12, 36); ctx.lineTo(12 + sw, 44); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(24, 36); ctx.lineTo(24 - sw, 44); ctx.stroke()
  }
}
