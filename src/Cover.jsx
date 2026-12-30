import { Biscuit } from './art/Pup'
import { studies } from './content'
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { studio } from './art/ribbon'
gsap.registerPlugin(ScrollTrigger)
export function Seal() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="#fff9e9" stroke="#281e26" strokeWidth="3.2" />
      <defs>
        <path id="rim" d="M60,60m-43,0a43,43 0 1,1 86,0a43,43 0 1,1 -86,0" />
      </defs>
      <text fontSize="12.5" fontWeight="850" letterSpacing="1.1">
        <textPath href="#rim" textLength="268">
          ADMIT ONE ✳ ADMIT ONE ✳ ADMIT ONE ✳{' '}
        </textPath>
      </text>
      <g transform="translate(24 31) scale(.12)">
        <Biscuit />
      </g>
    </svg>
  )
}
export function Arrow({ angle = 0 }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
      aria-hidden="true"
    >
      <path stroke="currentColor" strokeWidth="2.5" d="M16 2v27M4 17l12 12 12-12" />
    </svg>
  )
}
function Knot({ reduced, phase, form = 0 }) {
  const canvas = useRef(),
    next = useRef(form)
  next.current = form
  useLayoutEffect(() => {
    const el = canvas.current,
      model = studio(el),
      events = new AbortController()
    const s = { signal: events.signal }
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      px = 0,
      py = 0,
      drag,
      spin = 0,
      time = 0,
      raf,
      last = 0,
      changed = true,
      prev = -1,
      from = next.current,
      to = from,
      mix = 0
    const resize = () => {
      el.width = el.height = Math.min(
        innerWidth < 720 ? 650 : 930,
        Math.ceil(el.offsetWidth * Math.min(2, devicePixelRatio)),
      )
      changed = true
    }
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    resize()
    function animate(now) {
      raf = requestAnimationFrame(animate)
      const p = phase.current
      if (!visible || p > 1.17 || (!changed && prev === p && reduced && next.current === to)) return
      let dt = Math.min(0.05, (now - last) / 1000)
      if (dt < (drag || from !== to || prev !== p || Math.abs(rx - x - px) > 0.01 ? 0.015 : 0.03)) return
      last = now
      if (!reduced) time += dt
      changed = false
      prev = p
      if (from === to && next.current !== to) to = next.current
      if (reduced) {
        from = to = next.current
        mix = 0
      }
      if (from !== to) {
        mix += dt * 1.2
        if (mix >= 1) {
          mix = 0
          from = to
        }
      }
      const f = reduced ? 1 : 1 - Math.exp(-10 * dt)
      if (!drag) {
        x += spin * dt
        spin *= Math.exp(-4 * dt)
      }
      rx += (x + px - rx) * f
      ry += (y + py - ry) * f
      const travel = reduced ? 0 : Math.min(p, 1)
      model.draw({
        ax: 0.21 + ry + 0.16 * Math.sin(time * 0.8) + travel * 0.65,
        ay: -0.26 + rx + 0.31 * Math.sin(time * 0.54) + travel * 3.4,
        az: -0.53 + 0.13 * Math.cos(time * 0.52) - travel * 1.1,
        from,
        to,
        mix: mix * mix * (3 - 2 * mix),
        tint: Math.min(1, Math.max(0, (p - 0.32) * 2)),
      })
    }
    const turn = (v) => {
      x += v
      changed = true
    }
    window.addEventListener(
      'pointermove',
      (e) => {
        if (drag) {
          const dx = e.clientX - drag.x,
            dy = e.clientY - drag.y
          drag.dist += Math.abs(dx) + Math.abs(dy)
          turn(dx * 0.011)
          y += dy * 0.01
          spin = reduced ? 0 : Math.max(-7, Math.min(7, dx * 0.44))
          drag.x = e.clientX
          drag.y = e.clientY
        } else if (!reduced && e.pointerType === 'mouse') {
          px = (e.clientX / innerWidth - 0.55) * 0.46
          py = (e.clientY / innerHeight - 0.5) * 0.42
        }
      },
      s,
    )
    el.addEventListener(
      'pointerdown',
      (e) => {
        el.setPointerCapture(e.pointerId)
        drag = { x: e.clientX, y: e.clientY, dist: 0 }
        spin = 0
      },
      s,
    )
    el.addEventListener(
      'pointerup',
      () => {
        if (drag?.dist < 5) turn(1.57)
        drag = null
      },
      s,
    )
    el.addEventListener('lostpointercapture', () => (drag = null), s)
    el.addEventListener(
      'keydown',
      (e) => {
        if (['ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(e.key)) {
          e.preventDefault()
          turn(e.key === 'ArrowLeft' ? -0.65 : 0.65)
        }
      },
      s,
    )
    animate(performance.now())
    return () => {
      cancelAnimationFrame(raf)
      events.abort()
      observer.disconnect()
      io.disconnect()
      model.dispose()
    }
  }, [reduced])
  return (
    <canvas
      role="button"
      tabIndex="0"
      ref={canvas}
      aria-label="Turn the sculpture. Drag, tap or use left and right arrows."
    />
  )
}
export default function Cover({ reduced, go }) {
  const root = useRef(),
    phase = useRef(0),
    [form, choose] = useState(0)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap
          .timeline()
          .from('.line b', { yPercent: 110, skewY: 7, duration: 0.85, stagger: 0.085, ease: 'power4.out' })
          .from('.seal', { scale: 0, rotation: -110, duration: 0.56, ease: 'back.out(1.7)' }, 0.43)
          .from('.object canvas', { scale: 0.36, rotation: 62, duration: 1.1, ease: 'expo.out' }, 0.05)
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=100%',
          scrub: true,
          onUpdate: (t) => (phase.current = t.progress),
          invalidateOnRefresh: true,
        },
      })
      tl.to('.object', { '--journey': 1, duration: 1, ease: reduced ? 'none' : 'power1.inOut' }, 0)
      if (!reduced)
        tl.to(
          '.line',
          { xPercent: -110, scaleY: 0.16, stagger: 0.07, ease: 'power2.in', duration: 0.62 },
          0,
        ).to('.seal', { rotation: 200, yPercent: 160, scale: 0.2, duration: 0.5 }, 0)
    }, root)
    return () => ctx.revert()
  }, [reduced])
  return (
    <div className="opening" ref={root}>
      <section id="cover" tabIndex="-1">
        <div className="title">
          <h1 aria-label="The Birthday Exhibition">
            {['THE', 'BIRTHDAY', 'EXHIBITION'].map((w) => (
              <span aria-hidden="true" key={w} className="line">
                <b>{w}</b>
              </span>
            ))}
          </h1>
          <button className="seal" onClick={() => go(1)} aria-label="Admit one, enter exhibition">
            <Seal />
          </button>
        </div>
        <div className="foot">
          <button className="enter" onClick={() => go(1)}>
            <span>
              <Arrow />
            </span>
            Enter exhibition
          </button>
          <div className="folio">
            01 <i /> 07
          </div>
          <div className="drag">
            <svg viewBox="0 0 34 22" width="34" fill="none" stroke="currentColor" strokeWidth="1.6">
              <ellipse cx="17" cy="11" rx="7" ry="10" />
              <path d="M6 6l-5 5 5 5M28 6l5 5-5 5" />
            </svg>{' '}
            Drag to rotate
          </div>
        </div>
      </section>
      <div className="object">
        <Knot {...{ phase, reduced, form }} />
      </div>
      <section id="sculpture" tabIndex="-1" aria-label="The shape of a year">
        <svg className="floor" viewBox="0 0 640 140" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse
              key={i}
              cx="320"
              cy="70"
              rx={320 - i * 26}
              ry={67 - i * 6}
              fill="none"
              stroke="#f8f8ea"
              opacity={0.45 - i * 0.04}
            />
          ))}
        </svg>
        <article className="caption">
          <p className="label">02 / The shape of a year</p>
          <div aria-live="polite" key={form}>
            <h2>{studies[form][0]}</h2>
            <p className="copy">{studies[form][1]}</p>
          </div>
          <div className="forms">
            {studies.map(([name], i) => (
              <button key={name} aria-label={name} aria-pressed={form === i} onClick={() => choose(i)}>
                <svg viewBox="-40 -40 80 80" aria-hidden="true">
                  <path d={icon(i)} stroke="currentColor" fill="none" strokeWidth="5" />
                </svg>
              </button>
            ))}
          </div>
          <p className="label">Choose a form · Drag to turn</p>
        </article>
        <button className="next" onClick={() => go(2)} aria-label="Go to possibilities">
          <Arrow />
        </button>
      </section>
    </div>
  )
}

function icon(i) {
  return (
    Array.from({ length: 121 }, (_, k) => {
      const a = (k * Math.PI) / 60,
        { cos, sin } = Math,
        r = 21 + 8 * cos(5 * a)
      const [x, y] = [
        [10 * (sin(a) + 2 * sin(2 * a)), 10 * (cos(a) - 2 * cos(2 * a))],
        [26 * cos(a), 19 * sin(a) + 6 * sin(4 * a)],
        [30 * cos(a), 18 * sin(2 * a)],
        [r * cos(a), r * sin(a)],
      ][i]
      return (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
    }).join('') + 'Z'
  )
}
