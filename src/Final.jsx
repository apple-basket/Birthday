import { PuppyBadge } from './art/Pup'
import { useState, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { words, objects } from './content'
import { Stamp } from './art/stamps'
import { Step, Next } from './Rooms'
import { Arrow } from './Cover'
import { studio } from './art/ribbon'
import './styles/final.css'

const colours = [
  ['Cobalt', '#173dff', '#effb6f'],
  ['Cherry', '#bc142f', '#ffc2cf'],
  ['Forest', '#094529', '#ffac5f'],
  ['Ink', '#111', '#f6f4e7'],
]
const layouts = ['Overprint', 'Sunburst', 'Mirror']
async function poster(canvas, svg, word, id, ink, layout, personal) {
  const [name, bg, fg] = colours[ink]
  const image = new Image()
  image.src =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      new XMLSerializer().serializeToString(svg).replace('<svg ', '<svg width="800" height="800" '),
    )
  await Promise.all([image.decode(), document.fonts.load('400 200px "Lilita One"'), document.fonts.ready])
  const c = canvas.getContext('2d')
  const title = words[word][0].toUpperCase()
  c.fillStyle = bg
  c.fillRect(0, 0, 1200, 1600)
  c.fillStyle = c.strokeStyle = fg
  c.lineWidth = 3
  c.font = 'bold 32px monospace'
  c.fillText('BIRTHDAY CLUB   /   THE EXHIBITION', 54, 77)
  c.textAlign = 'right'
  c.fillText('ED. 0' + (word + 1) + '–0' + (id + 1) + ' / 01', 1146, 77)
  c.textAlign = 'center'
  c.fillRect(54, 106, 1092, 3)
  c.fillRect(54, 1428, 1092, 3)
  function line(y, h, outline = false, flip = false) {
    c.save()
    c.translate(600, y)
    c.font = '400 400px "Lilita One"'
    const m = c.measureText(title)
    c.scale(1080 / m.width, ((flip ? -1 : 1) * h) / m.actualBoundingBoxAscent)
    if (outline) c.strokeText(title, 0, 0)
    else c.fillText(title, 0, 0)
    c.restore()
  }
  if (layout === 0) {
    for (let i = 0; i < 4; i++) line(441 + i * 316, 298, i % 2 === 1)
  } else if (layout === 1) {
    c.save()
    c.translate(600, 615)
    for (let i = 0; i < 36; i++) {
      c.rotate(Math.PI / 18)
      c.fillRect(-16, 0, 32, 465)
    }
    c.restore()
    line(1380, 310)
  } else {
    line(745, 575)
    line(780, 575, false, true)
  }
  c.save()
  c.translate(layout === 0 ? 665 : 600, layout === 1 ? 615 : 780)
  c.rotate(layout === 2 ? 0.21 : -0.29)
  const w = [690, 565, 665][layout]
  c.drawImage(image, -w / 2, -w / 2, w, w)
  c.restore()
  c.font = 'bold 32px monospace'
  c.textAlign = 'left'
  c.fillText(
    'HAPPY BIRTHDAY' + (personal.recipient ? ', ' + personal.recipient.toUpperCase() : '!'),
    54,
    1490,
    1080,
  )
  c.fillText('WISH NO. 0' + (id + 1) + ' / ' + objects[id][0].toUpperCase(), 54, 1542, 814)
  c.textAlign = 'right'
  c.fillText(name.toUpperCase(), 1146, 1542)
}
function drawLine(context, stroke) {
  const { points, color } = stroke
  context.lineWidth = 15
  context.strokeStyle = color
  context.lineJoin = context.lineCap = 'round'
  context.beginPath()
  context.moveTo(...points[0])
  for (const p of points) context.lineTo(...p)
  context.stroke()
}
function Drawing({ posterRef, layer, ready }) {
  const pad = useRef(),
    dialog = useRef(),
    active = useRef(),
    history = useRef([])
  const [color, change] = useState('#ff501b'),
    [count, update] = useState(0)
  function redraw() {
    const c = layer.current.getContext('2d')
    c.clearRect(0, 0, 1200, 1600)
    for (const mark of history.current) drawLine(c, mark)
    const p = pad.current.getContext('2d')
    p.drawImage(posterRef.current, 0, 0)
    p.drawImage(layer.current, 0, 0)
    update(history.current.length)
  }
  function point(e) {
    const { left, top, width, height } = pad.current.getBoundingClientRect()
    return [((e.clientX - left) * 1200) / width, ((e.clientY - top) * 1600) / height]
  }
  function start(e) {
    if (!e.isPrimary) return
    pad.current.setPointerCapture(e.pointerId)
    const mark = { points: [point(e)], color }
    history.current.push(mark)
    active.current = mark
    extend(e)
  }
  function extend(e) {
    if (!e.isPrimary || !active.current) return
    const { points, color } = active.current
    points.push(point(e))
    drawLine(pad.current.getContext('2d'), { points: points.slice(-2), color })
  }
  function stop(e) {
    if (!active.current || !e.isPrimary) return
    active.current = null
    redraw()
  }
  return (
    <>
      <button
        disabled={!ready}
        className="draw"
        onClick={() => {
          dialog.current.showModal()
          redraw()
        }}
      >
        Draw on print ↗
      </button>
      <dialog className="drawing" ref={dialog} aria-label="Draw on print">
        <div className="pad">
          <p>Pick an ink and draw on the print.</p>
          <canvas
            ref={pad}
            width="1200"
            height="1600"
            onPointerDown={start}
            onPointerMove={extend}
            onLostPointerCapture={stop}
            aria-label="Draw a signature or doodle"
          />
          <div className="pens">
            {['#ff501b', '#fff', '#151515', '#e5ff54'].map((v, i) => (
              <button
                aria-label={['Orange', 'White', 'Black', 'Lime'][i] + ' pen'}
                key={v}
                style={{ background: v }}
                aria-pressed={color === v}
                onClick={() => change(v)}
              />
            ))}
            <button
              disabled={!count}
              onClick={() => {
                history.current.pop()
                redraw()
              }}
            >
              Undo
            </button>
            <button className="pill" onClick={() => dialog.current.close()}>
              Done
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
export function Press({ word, setWord, picked, pick, go, personal, reduced }) {
  const [ink, change] = useState(0),
    [layout, arrange] = useState(0),
    [ready, set] = useState(false),
    [error, fail] = useState(false)
  const layer = useRef(),
    id = picked ?? 8,
    canvas = useRef(),
    icon = useRef(),
    ref = useRef()
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.print', {
        rotationZ: 34,
        rotationY: 84,
        yPercent: 90,
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced])
  useLayoutEffect(() => {
    let alive = true
    set(false)
    fail(false)
    const work = document.createElement('canvas')
    work.width = 1200
    work.height = 1600
    poster(work, icon.current.firstChild, word, id, ink, layout, personal)
      .then(() => {
        if (!alive) return
        canvas.current.getContext('2d').drawImage(work, 0, 0)
        if (!reduced)
          gsap.fromTo(
            canvas.current,
            { clipPath: 'inset(0 0 99% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 0.42, ease: 'power3.out', overwrite: true },
          )
        set(true)
      })
      .catch(() => {
        if (alive) fail(true)
      })
    const target = canvas.current
    return () => {
      alive = false
      gsap.killTweensOf(target)
      target.style.clipPath = ''
    }
  }, [word, id, ink, layout, personal, reduced])
  function save() {
    const link = document.createElement('a')
    const composite = document.createElement('canvas')
    composite.width = 1200
    composite.height = 1600
    const c = composite.getContext('2d')
    c.drawImage(canvas.current, 0, 0)
    c.drawImage(layer.current, 0, 0)
    composite.toBlob((blob) => {
      if (!blob) {
        fail(true)
        return
      }
      link.download = 'Birthday-Print.png'
      link.href = URL.createObjectURL(blob)
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    }, 'image/png')
  }
  return (
    <section id="print" tabIndex="-1" ref={ref} aria-label="The print room">
      <span ref={icon} hidden>
        <Stamp id={id} />
      </span>
      <div className="print">
        <canvas
          width="1200"
          height="1600"
          ref={canvas}
          aria-label={words[word][0] + ' birthday poster with ' + objects[id][0]}
        />
        <canvas aria-hidden="true" ref={layer} className="overlay" width="1200" height="1600" />
      </div>
      <article>
        <p className="label">06 / Souvenir workshop</p>
        <h2>Make a print.</h2>
        <p>Remix your word and sticker. Keep a copy for the year ahead.</p>
        {[
          ['Word', words[word][0], word, setWord, words],
          ['Sticker', objects[id][0], id, pick, objects],
          ['Layout', layouts[layout], layout, arrange, layouts],
          ['Ink', colours[ink][0], ink, change, colours],
        ].map(([label, value, v, update, list]) => (
          <div key={label} className="setting">
            <span className="label">{label}</span>
            <b aria-live="polite">{value}</b>
            <Step
              name={label.toLowerCase()}
              prev={() => update((v + list.length - 1) % list.length)}
              next={() => update((v + 1) % list.length)}
            />
          </div>
        ))}
        <div className="printActions">
          <button className="pill" onClick={save} disabled={!ready}>
            {error ? 'Print unavailable' : 'Save print'} <Arrow />
          </button>
          <Drawing posterRef={canvas} layer={layer} ready={ready} />
        </div>
      </article>
      <Next i={6} go={go} />
    </section>
  )
}

function Bow({ reduced }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const el = ref.current,
      artist = studio(el)
    let frame,
      t = 0,
      last = 0,
      seen = false
    function draw(now) {
      if (now - last > 24) {
        last = now
        t += 0.022
        artist.draw({
          ax: 0.22 + 0.16 * Math.cos(t),
          ay: 0.18 * Math.sin(t),
          az: -0.46 + 0.15 * Math.sin(t * 0.7),
          from: 0,
          to: 0,
          mix: 0,
          tint: 0,
        })
      }
      if (seen && !reduced) frame = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      cancelAnimationFrame(frame)
      if (seen) frame = requestAnimationFrame(draw)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      artist.dispose()
    }
  }, [reduced])
  return <canvas width="620" height="620" ref={ref} />
}

// Paired edges roll over one another to expose alternating faces of each streamer.
function stream(i) {
  const t = i * 2.4
  const points = []
  for (let j = 0; j <= 120; j++) {
    const x = j / 120,
      u = 1.35 + x * (5 + (i % 3)) * Math.PI
    const y = Math.sin(u) * 43 + Math.sin(x * 4 + t) * 64
    points.push([x * 780, y, Math.cos(u) * 19])
  }
  return points.slice(1).map(([x, y, w], j) => {
    const [a, b, c] = points[j]
    return (
      <path
        key={j}
        fill={w < 0 ? 'currentColor' : ['#8bb0ff', '#ffba83', '#cc1953'][i % 3]}
        d={
          'M' +
          a +
          ' ' +
          (b - c) +
          ' L' +
          (x + 0.6) +
          ' ' +
          (y - w) +
          'V' +
          (y + w) +
          'L' +
          a +
          ' ' +
          (b + c) +
          'Z'
        }
      />
    )
  })
}
export function Celebration({ personal, word, reduced, replay }) {
  const [open, unwrap] = useState(false),
    ref = useRef(),
    button = useRef(),
    pull = useRef(),
    exit = useRef()
  useLayoutEffect(() => () => exit.current?.kill(), [open, reduced])
  function unbox() {
    const finish = () => {
      unwrap(true)
      requestAnimationFrame(() => button.current?.focus({ preventScroll: true }))
    }
    if (reduced) {
      finish()
      return
    }
    if (exit.current?.isActive()) return
    const el = ref.current
    exit.current = gsap
      .timeline({ onComplete: finish })
      .to(pull.current, {
        rotation: 52,
        xPercent: 135,
        yPercent: -105,
        scale: 1.65,
        ease: 'power3.in',
        duration: 0.48,
      })
      .to(el.querySelector('.tape'), { xPercent: -102, duration: 0.43, ease: 'power3.in' }, 0.08)
      .to(el.querySelector('.wrap'), { yPercent: 106, duration: 0.4, ease: 'power3.in' }, 0.11)
      .to(
        el.querySelector('.gift'),
        { clipPath: 'inset(0% 50% 0% 50%)', ease: 'power4.in', duration: 0.4 },
        0.14,
      )
  }
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      if (!open) {
        gsap.from('.wrap', {
          scaleY: 0.03,
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 12%', scrub: true },
        })
        gsap.from('.tape', {
          scaleX: 0,
          scrollTrigger: { trigger: ref.current, start: 'top 66%', end: 'top 4%', scrub: true },
        })
        return
      }
      gsap
        .timeline()
        .from('.stream', { scale: 0.12, rotation: -43, duration: 1.25, stagger: 0.025, ease: 'expo.out' })
        .from(
          '.greeting b',
          {
            scaleY: 0,
            rotation: 8,
            transformOrigin: 'center bottom',
            stagger: 0.12,
            ease: 'back.out(1.65)',
            duration: 0.68,
          },
          0.12,
        )
        .from('.dedication', { clipPath: 'inset(0 100% 0 0)', duration: 0.7 }, 0.62)
    }, ref)
    return () => ctx.revert()
  }, [open, reduced])
  return (
    <section id="celebration" tabIndex="-1" aria-label="The celebration" ref={ref}>
      {!open ? (
        <div className="gift">
          <div className="paper" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i}>HAPPY BIRTHDAY ✳ HAPPY BIRTHDAY ✳ HAPPY BIRTHDAY ✳ </div>
            ))}
          </div>
          <div className="wrap" />
          <div className="tape" />
          <button className="pull" ref={pull} onClick={unbox}>
            <Bow reduced={reduced} />
            <span>
              Pull the bow <Arrow angle={-135} />
            </span>
          </button>
        </div>
      ) : (
        <>
          <svg className="fire" viewBox="-600 -480 1200 960" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <g
                key={i}
                transform={'rotate(' + i * 24 + ')'}
                color={['#133cff', '#ff5124', '#ff95b7'][i % 3]}
              >
                <g className="stream" transform="translate(350 0)">
                  {stream(i)}
                </g>
              </g>
            ))}
          </svg>
          <div className="greeting" aria-live="polite">
            <div className="partyFinal">
              <PuppyBadge />
            </div>
            <h2>
              <b>Happy</b>
              <b>Birthday!</b>
            </h2>
            <div className="dedication">
              {personal.recipient && <h3>{personal.recipient}</h3>}
              <p>
                {
                  [
                    'May you always find a reason to play.',
                    'Here’s to the things you’ll dare to do.',
                    'May you find room to rest, whenever you need it.',
                    'I can’t wait to see what you make.',
                    'May you wander into good company.',
                    'Here’s to another year of growing your own way.',
                  ][word]
                }
              </p>
            </div>
          </div>
          <div className="restart">
            <button
              onClick={() => {
                unwrap(false)
                requestAnimationFrame(() => pull.current?.focus({ preventScroll: true }))
              }}
            >
              Wrap again
            </button>
            <button className="pill" ref={button} onClick={replay}>
              Replay everything <Arrow angle={180} />
            </button>
          </div>
        </>
      )}
    </section>
  )
}
