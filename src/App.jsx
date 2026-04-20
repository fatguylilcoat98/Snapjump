/*
 * SnapJump — The Good Neighbor Guard
 * Built by Christopher Hughes · Sacramento, CA
 * Created with the help of AI collaborators (Claude · GPT · Gemini · Groq)
 * Truth · Safety · We Got Your Back
 */
import React, { useEffect, useRef, useState, useCallback } from 'react'
import { CANVAS_W, CANVAS_H, LEVELS, TOTAL_LIVES, PLAYER_W, PLAYER_H } from './constants.js'
import { AVATARS } from './avatars.js'
import { AvatarPreview } from './AvatarPreview.jsx'
import {
  drawBackground, drawPlatform, drawCoin, drawEnemy, drawExit, drawHUD,
} from './drawWorld.js'
import { drawPlayer } from './drawPlayer.js'
import { buildInitialState, stepPhysics, respawn, makeStars } from './game.js'

const SCREEN = { UPLOAD: 'upload', AVATAR: 'avatar', GAME: 'game', WIN: 'win', DEAD: 'dead', COMPLETE: 'complete' }

export default function App() {
  const [screen, setScreen] = useState(SCREEN.UPLOAD)
  const [photo, setPhoto] = useState(null)
  const [avatarId, setAvatarId] = useState(AVATARS[0].id)
  const [levelIdx, setLevelIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(TOTAL_LIVES)

  const onPhoto = (file) => {
    if (!file) return
    const img = new Image()
    img.onload = () => { setPhoto(img); setScreen(SCREEN.AVATAR) }
    img.src = URL.createObjectURL(file)
  }

  const skipPhoto = () => { setPhoto(null); setScreen(SCREEN.AVATAR) }

  const startRun = () => {
    setLevelIdx(0); setScore(0); setLives(TOTAL_LIVES); setScreen(SCREEN.GAME)
  }

  return (
    <div style={styles.app}>
      <Header />
      {screen === SCREEN.UPLOAD && <UploadScreen onPhoto={onPhoto} onSkip={skipPhoto} />}
      {screen === SCREEN.AVATAR && (
        <AvatarSelectScreen
          avatarId={avatarId}
          setAvatarId={setAvatarId}
          onStart={startRun}
          onBack={() => setScreen(SCREEN.UPLOAD)}
        />
      )}
      {screen === SCREEN.GAME && (
        <GameScreen
          photo={photo}
          avatarId={avatarId}
          levelIdx={levelIdx}
          setLevelIdx={setLevelIdx}
          score={score}
          setScore={setScore}
          lives={lives}
          setLives={setLives}
          onWin={() => setScreen(SCREEN.WIN)}
          onDead={() => setScreen(SCREEN.DEAD)}
          onComplete={() => setScreen(SCREEN.COMPLETE)}
        />
      )}
      {screen === SCREEN.WIN && (
        <EndCard
          title={`LEVEL ${levelIdx + 1} CLEAR`}
          score={score}
          lives={lives}
          buttons={[
            { label: 'Next Level', onClick: () => { setLevelIdx((i) => i + 1); setScreen(SCREEN.GAME) } },
          ]}
        />
      )}
      {screen === SCREEN.DEAD && (
        <EndCard
          title="GAME OVER"
          score={score}
          buttons={[
            { label: 'Try Again', onClick: startRun },
            { label: 'Change Avatar', onClick: () => setScreen(SCREEN.AVATAR), ghost: true },
          ]}
        />
      )}
      {screen === SCREEN.COMPLETE && (
        <EndCard
          title="ALL 5 LEVELS CLEARED"
          score={score}
          buttons={[
            { label: 'Play Again', onClick: startRun },
            { label: 'New Photo', onClick: () => { setPhoto(null); setScreen(SCREEN.UPLOAD) }, ghost: true },
          ]}
        />
      )}
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <div style={styles.header}>
      <div style={styles.title}>SnapJump</div>
      <div style={styles.subtitle}>THE GOOD NEIGHBOR GUARD</div>
    </div>
  )
}

function Footer() {
  return (
    <div style={styles.footer}>
      Built by Christopher Hughes · Sacramento, CA · Truth · Safety · We Got Your Back
    </div>
  )
}

function UploadScreen({ onPhoto, onSkip }) {
  const inputRef = useRef(null)
  return (
    <div style={styles.card}>
      <h2 style={styles.h2}>STEP 1 — SNAP A PHOTO</h2>
      <p style={styles.p}>Upload any picture. It becomes your game world. Or skip for a classic starfield.</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => onPhoto(e.target.files?.[0])}
      />
      <div style={styles.btnRow}>
        <button style={styles.btn} onClick={() => inputRef.current?.click()}>Upload Photo</button>
        <button style={styles.btnGhost} onClick={onSkip}>Skip Photo</button>
      </div>
    </div>
  )
}

function AvatarSelectScreen({ avatarId, setAvatarId, onStart, onBack }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.h2}>STEP 2 — PICK YOUR HERO</h2>
      <div style={styles.grid}>
        {AVATARS.map((a) => {
          const selected = a.id === avatarId
          return (
            <button
              key={a.id}
              onClick={() => setAvatarId(a.id)}
              style={{
                ...styles.avatarTile,
                border: selected ? `3px solid ${a.accent}` : '3px solid #333',
                background: selected ? `linear-gradient(135deg, ${a.body}22, ${a.accent}22)` : '#141420',
              }}
            >
              <AvatarPreview id={a.id} size={82} />
              <div style={{ ...styles.avatarName, color: a.accent }}>{a.name}</div>
              <div style={styles.avatarTag}>{a.tagline}</div>
            </button>
          )
        })}
      </div>
      <div style={styles.btnRow}>
        <button style={styles.btn} onClick={onStart}>Start Level 1</button>
        <button style={styles.btnGhost} onClick={onBack}>Back</button>
      </div>
    </div>
  )
}

function EndCard({ title, score, lives, buttons }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.h2}>{title}</h2>
      <div style={styles.scoreRow}>SCORE: <span style={{ color: '#FFD23F' }}>{String(score).padStart(4, '0')}</span></div>
      {typeof lives === 'number' && (
        <div style={styles.scoreRow}>LIVES: <span style={{ color: '#FF6B6B' }}>{'\u2764'.repeat(Math.max(0, lives))}</span></div>
      )}
      <div style={styles.btnRow}>
        {buttons.map((b) => (
          <button key={b.label} style={b.ghost ? styles.btnGhost : styles.btn} onClick={b.onClick}>{b.label}</button>
        ))}
      </div>
    </div>
  )
}

function GameScreen(props) {
  const {
    photo, avatarId, levelIdx, setLevelIdx, score, setScore, lives, setLives,
    onWin, onDead, onComplete,
  } = props
  const canvasRef = useRef(null)
  const stateRef = useRef(null)
  const starsRef = useRef(makeStars())
  const inputRef = useRef({ left: false, right: false, jump: false })
  const frameRef = useRef(0)
  const rafRef = useRef(0)
  const endedRef = useRef(false)

  const livesRef = useRef(lives)
  const scoreRef = useRef(score)
  useEffect(() => { livesRef.current = lives }, [lives])
  useEffect(() => { scoreRef.current = score }, [score])

  const avatar = AVATARS.find((a) => a.id === avatarId) || AVATARS[0]

  // reset state whenever level changes
  useEffect(() => {
    stateRef.current = buildInitialState(levelIdx)
    endedRef.current = false
  }, [levelIdx])

  // keyboard
  useEffect(() => {
    const down = (e) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) inputRef.current.left = true
      if (['ArrowRight', 'd', 'D'].includes(e.key)) inputRef.current.right = true
      if (['ArrowUp', 'w', 'W', ' '].includes(e.key)) { inputRef.current.jump = true; e.preventDefault?.() }
    }
    const up = (e) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) inputRef.current.left = false
      if (['ArrowRight', 'd', 'D'].includes(e.key)) inputRef.current.right = false
      if (['ArrowUp', 'w', 'W', ' '].includes(e.key)) inputRef.current.jump = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  // game loop
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d')
    const loop = () => {
      frameRef.current += 1
      const frame = frameRef.current
      const state = stateRef.current
      const lvl = LEVELS[levelIdx]

      if (!endedRef.current) {
        stepPhysics(
          state,
          inputRef.current,
          levelIdx,
          () => {
            // onDeath
            const nextLives = livesRef.current - 1
            setLives(nextLives)
            livesRef.current = nextLives
            if (nextLives <= 0) {
              endedRef.current = true
              onDead()
            } else {
              respawn(state, levelIdx)
            }
          },
          () => {
            // onWin
            endedRef.current = true
            if (levelIdx >= LEVELS.length - 1) onComplete()
            else onWin()
          },
          () => {
            // onCoin
            const next = scoreRef.current + 10
            setScore(next)
            scoreRef.current = next
          },
        )
      }

      // render
      drawBackground(ctx, lvl, photo, starsRef.current, frame)
      for (const pl of lvl.platforms) drawPlatform(ctx, pl)
      drawExit(ctx, lvl.exitX, lvl.exitY, frame)
      for (const c of state.coins) if (!c.taken) drawCoin(ctx, c, frame)
      for (const e of state.enemies) drawEnemy(ctx, e, frame)
      drawPlayer(ctx, state.player, avatar, frame)
      drawHUD(ctx, levelIdx + 1, scoreRef.current, livesRef.current)

      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [levelIdx, photo, avatar, onWin, onDead, onComplete, setLives, setScore])

  // touch buttons
  const bind = (key) => ({
    onTouchStart: (e) => { e.preventDefault(); inputRef.current[key] = true },
    onTouchEnd:   (e) => { e.preventDefault(); inputRef.current[key] = false },
    onMouseDown:  () => { inputRef.current[key] = true },
    onMouseUp:    () => { inputRef.current[key] = false },
    onMouseLeave: () => { inputRef.current[key] = false },
  })

  return (
    <div style={styles.gameWrap}>
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        style={styles.canvas}
      />
      <div style={styles.touchBar}>
        <div style={styles.touchSide}>
          <button style={styles.touchBtn} {...bind('left')} aria-label="Left">{'\u25C0'}</button>
          <button style={styles.touchBtn} {...bind('right')} aria-label="Right">{'\u25B6'}</button>
        </div>
        <div style={styles.touchSide}>
          <button style={{ ...styles.touchBtn, ...styles.jumpBtn }} {...bind('jump')} aria-label="Jump">{'JUMP \u2191'}</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#0a0a0f',
    color: '#eee',
    fontFamily: '"Courier New", monospace',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px 12px 28px',
  },
  header: { textAlign: 'center', marginBottom: 12 },
  title: {
    fontSize: 38,
    fontWeight: 900,
    letterSpacing: 4,
    background: 'linear-gradient(135deg, #FFD700, #FF6B35)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: { fontSize: 12, letterSpacing: 6, color: '#888' },
  footer: { fontSize: 11, color: '#555', marginTop: 18, textAlign: 'center' },
  card: {
    background: '#141420',
    border: '2px solid #FFD70033',
    borderRadius: 10,
    padding: 20,
    width: 'min(820px, 100%)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
  },
  h2: { margin: '0 0 10px', fontSize: 20, letterSpacing: 2, color: '#FFD23F' },
  p: { margin: '0 0 14px', color: '#bbb', fontSize: 14 },
  btnRow: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 },
  btn: {
    background: 'linear-gradient(135deg, #FFD700, #FF6B35)',
    color: '#1a1a1a',
    fontWeight: 900,
    fontFamily: '"Courier New", monospace',
    letterSpacing: 2,
    border: 'none',
    padding: '12px 18px',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
  },
  btnGhost: {
    background: 'linear-gradient(135deg, #23232e, #0f0f18)',
    color: '#FFD23F',
    fontWeight: 900,
    fontFamily: '"Courier New", monospace',
    letterSpacing: 2,
    border: '1px solid #FFD70044',
    padding: '12px 18px',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: 10,
  },
  avatarTile: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: 6, padding: '10px 8px', borderRadius: 10, cursor: 'pointer',
    fontFamily: '"Courier New", monospace',
  },
  avatarName: { fontWeight: 900, fontSize: 13, letterSpacing: 1, textAlign: 'center' },
  avatarTag:  { color: '#999', fontSize: 10, textAlign: 'center' },
  scoreRow: { fontSize: 16, margin: '6px 0' },
  gameWrap: { width: 'min(820px, 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  canvas: {
    width: '100%',
    maxWidth: CANVAS_W,
    aspectRatio: `${CANVAS_W} / ${CANVAS_H}`,
    background: '#000',
    borderRadius: 8,
    border: '2px solid #FFD70044',
    imageRendering: 'pixelated',
    touchAction: 'none',
  },
  touchBar: {
    width: '100%',
    maxWidth: CANVAS_W,
    marginTop: 10,
    background: '#141420',
    borderRadius: 8,
    padding: 10,
    display: 'flex',
    justifyContent: 'space-between',
    gap: 10,
  },
  touchSide: { display: 'flex', gap: 8 },
  touchBtn: {
    minWidth: 64, minHeight: 52, fontSize: 20, fontWeight: 900,
    background: 'linear-gradient(135deg, #23232e, #0f0f18)',
    color: '#FFD23F',
    border: '1px solid #FFD70044',
    borderRadius: 8,
    cursor: 'pointer',
    fontFamily: '"Courier New", monospace',
    userSelect: 'none',
    touchAction: 'none',
  },
  jumpBtn: {
    background: 'linear-gradient(135deg, #FFD700, #FF6B35)',
    color: '#1a1a1a',
    minWidth: 110,
  },
}
