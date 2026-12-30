import { PuppyBadge } from './art/Pup'
import { useRef, useState, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { words, objects } from './content'
import { Arrow } from './Cover'
import { Stamp } from './art/stamps'
import './styles/rooms.css'

export function Next({ go, i }) {
  return (
    <button className="next" aria-label="Next room" onClick={() => go(i)}>
      <Arrow />
    </button>
  )
}
export function Step({ prev, next, name }) {
  return (
    <div className="step">
      <button aria-label={'Previous ' + name} onClick={prev}>
        <Arrow angle={90} />
      </button>
      <button aria-label={'Next ' + name} onClick={next}>
        <Arrow angle={-90} />
      </button>
    </div>
  )
}
export function Possibilities({ word, setWord, go, reduced }) {
  const [title, copy] = words[word],
    ref = useRef(),
    stage = useRef()
  function choose(delta) {
    setWord((word + delta + words.length) % words.length)
  }
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const start = [
        { rotate: 90, yPercent: -125, transformOrigin: 'left bottom' },
        { skewX: 58, xPercent: -160 },
        { scaleY: 0.05, transformOrigin: 'center bottom' },
        { rotationY: -100 },
        { xPercent: 230, scaleX: 0.1 },
        { scale: 0, transformOrigin: 'bottom center' },
      ]
      gsap.from('.live span', {
        ...start[word],
        stagger: 0.069,
        duration: 0.75,
        ease: word === 0 ? 'bounce.out' : 'expo.out',
      })
      gsap.from('.echo', {
        scaleY: 0,
        stagger: 0.045,
        transformOrigin: 'bottom',
        ease: 'power3.out',
        duration: 0.7,
      })
      gsap.fromTo(
        '.specimen',
        { rotation: -12, xPercent: 42 },
        {
          rotation: 0,
          xPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [word, reduced])
  function move(e) {
    if (reduced) return
    const { left, top, width, height } = stage.current.getBoundingClientRect()
    stage.current.style.setProperty('--x', ((e.clientX - left) / width - 0.5) * 10 + 'vw')
    stage.current.style.setProperty('--y', ((e.clientY - top) / height - 0.5) * 12 + 'svh')
  }
  return (
    <section id="words" ref={ref} tabIndex="-1" aria-label="Possibilities">
      <div className="wordTop">
        <p className="label">03 / Possibilities</p>
        <h2>
          Pick a word
          <br />
          for your year.
        </h2>
      </div>
      <button
        className="specimen"
        key={word}
        aria-label={'Change word, currently ' + title}
        onPointerMove={move}
        ref={stage}
        onClick={() => choose(1)}
        style={{ '--w': title.length }}
      >
        {Array.from({ length: 7 }, (_, i) => (
          <em key={i} aria-hidden="true" className="echo" style={{ '--i': (7 - i) / 7 }}>
            {title}
          </em>
        ))}
        <em className="live">
          {[...title].map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </em>
      </button>
      <div className="wordBase">
        <Step prev={() => choose(-1)} next={() => choose(1)} name="word" />
        <p aria-live="polite" className="copy">
          {copy}
        </p>
      </div>
      <Next go={go} i={3} />
    </section>
  )
}
export function Little({ picked, pick, go, reduced }) {
  const [seen, visit] = useState([]),
    ref = useRef()
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.stamp', {
        y: '55svh',
        rotation: 100,
        stagger: { each: 0.055, from: 'random' },
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced])
  return (
    <section id="little" ref={ref} tabIndex="-1" aria-label="Little things">
      <article>
        <p className="label">04 / Little things</p>
        <h2>Small joys.</h2>
        <p className="copy">
          Tap a sticker to find a wish. The last one you pick goes on your birthday print.
        </p>
        <div className="discovery" aria-live="polite" key={picked}>
          <p className="label">
            {seen.length} / {objects.length} found
          </p>
          {picked !== null && (
            <>
              <h3>{objects[picked][0]}</h3>
              <p>{objects[picked][1]}</p>
            </>
          )}
        </div>
      </article>
      <div className="wall">
        {objects.map(([name], i) => (
          <button
            key={i}
            aria-label={name}
            aria-pressed={picked === i}
            onClick={() => {
              pick(i)
              if (!seen.includes(i)) visit([...seen, i])
            }}
            className="stamp"
          >
            <Stamp id={i} />
            {seen.includes(i) && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      <Next i={4} go={go} />
    </section>
  )
}
export function Letter({ personal, go, reduced }) {
  const dialog = useRef(),
    ref = useRef()
  const [open, set] = useState(false)
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.mail', {
        rotation: 28,
        xPercent: -90,
        rotationX: 58,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', end: 'top 2%', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced])
  return (
    <section id="letter" aria-label="The personal room" tabIndex="-1" ref={ref}>
      <p className="label">05 / The personal room</p>
      <button
        className={'mail ' + (open ? 'opened' : '')}
        onClick={() => {
          dialog.current.showModal()
          dialog.current.scrollTop = 0
          set(true)
        }}
        aria-label="Open letter"
      >
        <span className="flap" />
        <span className="sealmark">
          <PuppyBadge />
        </span>
        <b>For you</b>
        <span className="label">Open letter ↗</span>
      </button>
      <dialog
        className="note"
        aria-label="Birthday letter"
        ref={dialog}
        onClose={() => set(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <article>
          <button aria-label="Close letter" className="close" onClick={() => dialog.current.close()}>
            ×
          </button>
          <p className="label">The Birthday Exhibition &nbsp; / &nbsp; 05</p>
          <h2>{personal.recipient ? 'Dear ' + personal.recipient + ',' : 'To you,'}</h2>
          <p>{personal.message}</p>
          {personal.sender && <h3>{personal.sender}</h3>}
          {personal.details && <p className="ps">{personal.details}</p>}
        </article>
      </dialog>
      <Next i={5} go={go} />
    </section>
  )
}
