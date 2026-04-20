/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */
import { CANVAS_W, CANVAS_H } from './constants.js'

export function drawBackground(ctx, level, photo, stars, frame) {
  if (photo) {
    ctx.globalAlpha = 0.35
    ctx.drawImage(photo, 0, 0, CANVAS_W, CANVAS_H)
    ctx.globalAlpha = 1
    ctx.fillStyle = level.bg
    ctx.globalAlpha = 0.8
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)
    ctx.globalAlpha = 1
  } else {
    ctx.fillStyle = level.bg
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)
    ctx.fillStyle = '#ffffff'
    for (const s of stars) {
      s.x = (s.x + s.vx) % CANVAS_W
      if (s.x < 0) s.x += CANVAS_W
      ctx.globalAlpha = s.a
      ctx.fillRect(s.x | 0, s.y | 0, 2, 2)
    }
    ctx.globalAlpha = 1
  }
}

export function drawPlatform(ctx, p) {
  const grd = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h)
  grd.addColorStop(0, '#5ab0ff')
  grd.addColorStop(1, '#0a2a5e')
  ctx.fillStyle = grd
  roundRect(ctx, p.x, p.y, p.w, p.h, 6)
  ctx.fill()
  ctx.strokeStyle = 'rgba(180, 220, 255, 0.9)'
  ctx.lineWidth = 2
  ctx.shadowColor = 'rgba(100, 180, 255, 0.6)'
  ctx.shadowBlur = 10
  roundRect(ctx, p.x, p.y, p.w, p.h, 6)
  ctx.stroke()
  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.fillRect(p.x + 6, p.y + 3, p.w - 12, 2)
}

export function drawCoin(ctx, c, frame) {
  const bob = Math.sin((frame + c.x) * 0.08) * 3
  const cx = c.x + 10
  const cy = c.y + 10 + bob
  ctx.save()
  ctx.shadowColor = '#FFD700'
  ctx.shadowBlur = 12
  ctx.fillStyle = '#FFD700'
  ctx.beginPath()
  ctx.arc(cx, cy, 10, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.strokeStyle = '#B8860B'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = '#8B4513'
  ctx.font = 'bold 14px "Courier New", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('$', cx, cy + 1)
  ctx.restore()
}

export function drawEnemy(ctx, e, frame) {
  const cx = e.x + 18
  const cy = e.y + 18
  const pulse = 1 + Math.sin(frame * 0.15) * 0.08
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = '#c0392b'
  ctx.strokeStyle = '#5a0f0f'
  ctx.lineWidth = 2
  ctx.beginPath()
  const points = 8
  for (let i = 0; i < points * 2; i++) {
    const r = (i % 2 === 0 ? 18 : 9) * pulse
    const a = (Math.PI * i) / points
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  const dir = e.speed > 0 ? 1 : -1
  drawEye(ctx, -5, -2, dir)
  drawEye(ctx, 6, -2, dir)
  ctx.restore()
}

function drawEye(ctx, x, y, dir) {
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(x, y, 3.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#111'
  ctx.beginPath()
  ctx.arc(x + dir * 1.2, y, 1.6, 0, Math.PI * 2)
  ctx.fill()
}

export function drawExit(ctx, x, y, frame) {
  const pulse = 0.75 + Math.sin(frame * 0.08) * 0.25
  const grd = ctx.createRadialGradient(x + 22, y + 22, 4, x + 22, y + 22, 40)
  grd.addColorStop(0, `rgba(255, 235, 120, ${pulse})`)
  grd.addColorStop(1, 'rgba(255, 235, 120, 0)')
  ctx.fillStyle = grd
  ctx.fillRect(x - 20, y - 20, 84, 84)
  ctx.fillStyle = '#1a1a2e'
  roundRect(ctx, x, y, 44, 44, 8)
  ctx.fill()
  ctx.strokeStyle = '#FFD700'
  ctx.lineWidth = 2
  roundRect(ctx, x, y, 44, 44, 8)
  ctx.stroke()
  ctx.font = '26px serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('\u2B50', x + 22, y + 24)
}

export function drawHUD(ctx, level, score, lives) {
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.fillRect(0, 0, CANVAS_W, 34)
  ctx.fillStyle = '#FFD23F'
  ctx.font = 'bold 16px "Courier New", monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(`LVL ${level}/5`, 12, 17)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff'
  ctx.fillText(`SCORE: ${String(score).padStart(4, '0')}`, CANVAS_W / 2, 17)
  ctx.textAlign = 'right'
  ctx.fillStyle = '#FF6B6B'
  const hearts = '\u2764'.repeat(Math.max(0, lives))
  ctx.fillText(`${hearts} x${lives}`, CANVAS_W - 12, 17)
  ctx.fillStyle = 'rgba(255,255,255,0.75)'
  ctx.font = '11px "Courier New", monospace'
  ctx.textAlign = 'left'
  ctx.fillText('ARROWS / WASD : MOVE   SPACE : JUMP', 10, CANVAS_H - 10)
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}
