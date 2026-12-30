import { useLayoutEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { Delivery, PuppyBadge } from './art/Pup'
import { Arrow } from './Cover'
import './styles/party.css'

// The greeting, message, ideas, countdown and balloon cues are adapted from
// Fajar Ghifari Nugroho's happybirthday (MIT). See public/licenses/happybirthday.txt.
const cues = {
  greeting: {
    title: 'Happy',
    announcement: 'Birthday!',
    subtitle: 'A little delivery, just for you.',
    action: 'What is it?',
  },
  chatbox: {
    message: 'Happy birthday!! I hope you get the biggest piece of cake. Okay, bye!',
    action: 'Wait, that’s it?',
  },
  ideas: {
    lines: ['Hehe…', 'Fooled you!'],
    subtitle: 'Your real surprise is in the box.',
    action: 'Open the gift',
  },
  countdown: { from: 3, goText: 'Surprise!' },
  balloons: { count: 16 },
}
const colours = ['#ff514d', '#4567fa', '#ffce36', '#ff95b6', '#7ae6c7']
function BirthdayTitle({ lines }) {
  return (
    <div className="bigType">
      {lines.map((s, i) => (
        <div className="chunk" key={s} aria-label={s}>
          {[...s].map((c, j) => (
            <span
              aria-hidden="true"
              key={j}
              style={{
                '--r': [-5, 2, -3, 4, -3, 2, -5, 3, 6][j % 9] + 'deg',
                '--lift': (j % 3 === 1 ? -0.034 : 0.01) + 'em',
              }}
            >
              {c === ' ' ? '\u00a0' : c}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
function Daisy({ x, y, r = 1 }) {
  return (
    <g
      transform={'translate(' + x + ' ' + y + ') scale(' + r + ')'}
      stroke="#302731"
      strokeWidth="3.6"
      strokeLinejoin="round"
    >
      <path
        fill="#fffef9"
        d="M-12-15C-12-42 19-40 14-13C44-22 45 9 19 10C42 30 10 47 2 22C-11 49-39 27-19 10C-45 7-39-22-12-15Z"
      />
      <circle cy="1" r="12" fill="#ffcd32" />
    </g>
  )
}
function World() {
  return (
    <div className="world" aria-hidden="true">
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="meadow">
        <path
          fill="#91d878"
          stroke="#332a2a"
          strokeWidth="4"
          d="M-10 110Q300 3 807 85Q1144 124 1450 7V241H-10Z"
        />
        <path
          fill="#baec84"
          stroke="#332a2a"
          strokeWidth="4"
          d="M-10 25Q380 192 787 86Q1099-1 1450 96V245H-10Z"
        />
        <path
          fill="none"
          d="M62 148l-8-16m14 16 7-25m275 87-4-16m10 16 9-19m342 1-9-13m17 13 5-17m579-44-7-15m13 15 8-17"
          stroke="#62ad57"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      <svg className="flowers" viewBox="0 0 1440 140">
        <Daisy x={142} y={62} r={0.88} />
        <Daisy x={196} y={88} r={0.54} />
        <Daisy x={540} y={43} r={0.54} />
        <Daisy x={1220} y={65} r={0.64} />
      </svg>
      <svg className="cloud c1" viewBox="0 0 300 110">
        <path d="M17 95Q-6 46 63 54C69-16 169-11 191 50Q233 20 247 62Q304 49 295 94Z" />
      </svg>
      <svg className="cloud c2" viewBox="0 0 300 110">
        <path d="M17 95Q-6 46 63 54C69-16 169-11 191 50Q233 20 247 62Q304 49 295 94Z" />
      </svg>
      <svg
        className="flags"
        viewBox="0 0 700 154"
        fill="none"
        stroke="#30242a"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M0-24Q315 196 703-82" />
        {Array.from({ length: 8 }, (_, i) => {
          const t = 0.072 + i * 0.107,
            x = 630 * t + 73 * t * t,
            y = -24 + 440 * t - 498 * t * t
          return (
            <path
              key={i}
              transform={
                'translate(' +
                x +
                ' ' +
                y +
                ') rotate(' +
                Math.atan2(440 - 996 * t, 630 + 146 * t) * 57.296 +
                ')'
              }
              d="M-26-1h52L0 57Z"
              fill={colours[i % 5]}
            />
          )
        })}
      </svg>
      {[
        [7, 25, 1],
        [47, 24, 2],
        [56, 35, 0],
        [91, 27, 2],
        [94, 54, 1],
        [49, 68, 3],
        [13, 77, 2],
        [84, 17, 0],
      ].map(([x, y, c], i) => (
        <svg
          key={x}
          className="pop"
          style={{ left: x + '%', top: y + '%', '--delay': -i * 0.51 + 's' }}
          viewBox="0 0 60 60"
          fill={colours[c]}
          stroke="#2b2229"
          strokeLinejoin="round"
          strokeWidth="4.5"
        >
          <path
            d={
              i % 3 === 2
                ? 'M12 5l36 9-17 30Z'
                : i % 3 === 0
                  ? 'M8 14Q34 7 23 32T55 44L52 54Q3 54 15 25L9 29Z'
                  : 'M29 4Q35 23 54 30Q35 35 30 55Q26 37 5 29Q25 26 29 4Z'
            }
          />
        </svg>
      ))}
    </div>
  )
}
function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      <div className="flash" />
      {Array.from({ length: cues.balloons.count }, (_, i) => (
        <svg
          className="balloon"
          key={i}
          style={{ left: ((i * 43) % 111) - 9 + '%', rotate: (i % 2 ? 7 : -7) + 'deg' }}
          viewBox="0 0 136 246"
          fill={colours[i % 5]}
          stroke="#2b2229"
          strokeWidth="4"
        >
          <path fill="none" d="M68 144q-24 24-3 48t-7 50" />
          <path d="M66 144l-7 13h18l-8-13C155 100 151 4 68 4S-21 101 66 144Z" />
          <path d="M25 65Q25 36 50 28" stroke="white" strokeLinecap="round" strokeWidth="12" />
        </svg>
      ))}
      {Array.from({ length: cues.countdown.from }, (_, i) => (
        <span key={i} className="number">
          {cues.countdown.from - i}
        </span>
      ))}
      <span className="taDa">{cues.countdown.goText}</span>
    </div>
  )
}
function runShow(root, finish, prepare) {
  const find = gsap.utils.selector(root)
  const tl = gsap.timeline()
  tl.to(find('.beat,.action'), { scale: 0.3, y: -80, opacity: 0, duration: 0.27 })
    .to(find('.pup'), { rotation: 9, scale: 1.12, duration: 0.25, yoyo: true, repeat: 3 }, 0)
    .set(find('.burst'), { visibility: 'visible' }, 0)
  find('.number').forEach((n, i) => {
    const at = 0.05 + i * 0.44
    tl.fromTo(
      n,
      { scale: 0, opacity: 0, rotation: -140 },
      { scale: 1, opacity: 1, rotation: 0, duration: 0.28, ease: 'back.out(1.7)' },
      at,
    ).to(n, { scale: 1.85, opacity: 0, duration: 0.18 }, at + 0.27)
  })
  tl.to(find('.boxLid'), { y: -560, rotation: 46, duration: 0.42, ease: 'power2.in' }, 1.15)
    .fromTo(find('.flash'), { scale: 0 }, { scale: 1, duration: 0.56, ease: 'power3.out' }, 1.35)
    .fromTo(
      find('.balloon'),
      { y: '105vh' },
      { y: '-155vh', duration: 1.65, stagger: 0.045, ease: 'power1.out' },
      1.29,
    )
    .fromTo(
      find('.taDa'),
      { scale: 0, rotation: -20 },
      { scale: 1, rotation: -6, duration: 0.65, ease: 'elastic.out(1,.55)' },
      1.56,
    )
    .to(find('.taDa'), { scale: 2, autoAlpha: 0, duration: 0.33 }, 2.5)
    .to(root, { clipPath: 'circle(0% at 50% 50%)', ease: 'power3.inOut', duration: 0.8 }, 2.64)
  // Stop the last balloon tweens once the iris has closed.
  tl.call(prepare, null, 2.45).call(finish, null, 3.44)
  return tl
}
export function Prologue({ personal, reduced, finish, prepare }) {
  const [part, show] = useState(0),
    root = useRef(),
    button = useRef()
  const opening = part === 3,
    step = Math.min(2, part),
    cue = [cues.greeting, cues.chatbox, cues.ideas][step]
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (opening) {
        if (reduced) finish()
        else runShow(root.current, finish, prepare)
        return
      }
      if (reduced) return
      const tl = gsap.timeline()
      if (!part)
        tl.from('.pup', { scale: 0.48, yPercent: 32, rotation: -18, duration: 0.9, ease: 'back.out(1.6)' }, 0)
      if (part === 1) {
        tl.from('.bubble', { scale: 0.2, opacity: 0, duration: 0.45, ease: 'back.out(1.5)' }, 0).fromTo(
          '.typed span',
          { visibility: 'hidden' },
          { visibility: 'visible', duration: 0.01, stagger: 0.026 },
          0.23,
        )
      } else {
        tl.fromTo(
          '.chunk span',
          { scale: 2, opacity: 0, rotation: 15 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.47, ease: 'back.out(1.8)', stagger: 0.033 },
          0.06,
        ).from('.scribble', { x: -34, autoAlpha: 0, duration: 0.33 }, 0.48)
      }
      tl.from('.action', { scale: 0, duration: 0.43, ease: 'back.out(1.6)' }, 0.42)
    }, root)
    return () => ctx.revert()
  }, [part, reduced])
  function next() {
    if (opening) return
    if (part === 2 && reduced) {
      finish()
      return
    }
    show(part + 1)
    button.current.focus({ preventScroll: true })
  }
  const name = personal.recipient || 'you'
  return (
    <div className="prologue" ref={root} data-step={part} role="region" aria-label="Birthday delivery">
      <World />
      <button
        className="pup"
        aria-label={part === 2 ? 'Open the present' : 'Tap Biscuit to continue'}
        onClick={next}
        tabIndex={-1}
      >
        <Delivery mood={step} />
      </button>
      <div className="banter">
        <div className="beat" key={step} aria-live="polite">
          {step === 0 ? (
            <>
              <p className={'hey ' + (name.length > 14 ? 'long' : '')}>Hey, {name}!</p>
              <BirthdayTitle lines={[cue.title, cue.announcement]} />
              <p className="scribble">{cue.subtitle}</p>
            </>
          ) : step === 1 ? (
            <>
              <p className="hey">One birthday text!</p>
              <div className="bubble">
                <div className="sender">
                  <PuppyBadge />
                  Biscuit
                </div>
                <p className="typed" aria-label={cue.message}>
                  {[...cue.message].map((c, i) => (
                    <span key={i} aria-hidden="true">
                      {c}
                    </span>
                  ))}
                </p>
              </div>
            </>
          ) : (
            <>
              <BirthdayTitle lines={cue.lines} />
              <p className="scribble">{cue.subtitle}</p>
            </>
          )}
        </div>
        <button className="action" ref={button} onClick={next}>
          {cue.action}
          <Arrow angle={-90} />
        </button>
      </div>
      <button className="skip" onClick={finish}>
        Skip intro{' '}
        <svg viewBox="0 0 22 16" fill="currentColor" width="19">
          <path d="M0 1l10 7L0 15ZM10 1l10 7-10 7Z" />
        </svg>
      </button>
      {opening && <Burst />}
    </div>
  )
}
