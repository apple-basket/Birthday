import { useState, useLayoutEffect, useRef } from 'react'
import { defaults, chapters } from './content'
import { Controls } from './components/Controls'
import { useReducedMotion } from './hooks/motion'
import { Possibilities, Little, Letter } from './Rooms'
import { Press, Celebration } from './Final'
import Cover from './Cover'
import { Prologue } from './Prologue'
import './styles/club.css'

function greeting() {
  if (window.voyageGift) return window.voyageGift
  try {
    return JSON.parse(localStorage.getItem('paper-skies-v1')) || defaults
  } catch {
    return defaults
  }
}
export default function App() {
  const system = useReducedMotion(),
    [pause, quiet] = useState(false),
    reduced = system || pause
  const [personal, personalize] = useState(greeting),
    [current, set] = useState(0),
    [run, restart] = useState(0)
  const [word, setWord] = useState(0),
    [picked, pick] = useState(null)
  const [intro, setIntro] = useState('playing'),
    target = useRef(0)
  const visiting = intro === 'done'
  function jump(i, instant) {
    const section = document.getElementById(chapters[i][0])
    section?.scrollIntoView({ behavior: instant || reduced ? 'instant' : 'smooth' })
    section?.focus({ preventScroll: true })
  }
  function go(i, instant = false) {
    if (!visiting) {
      target.current = i
      setIntro('done')
    } else jump(i, instant)
  }
  function replay() {
    window.scrollTo({ top: 0, behavior: 'instant' })
    set(0)
    target.current = 0
    pick(null)
    setWord(0)
    restart((r) => r + 1)
    setIntro('playing')
  }
  function onEdit(data) {
    personalize(data)
    try {
      localStorage.setItem('paper-skies-v1', JSON.stringify(data))
    } catch {}
  }
  useLayoutEffect(() => {
    if (!visiting) return
    jump(target.current, true)
    const sections = [...document.querySelectorAll('section')]
    const track = () =>
      set(sections.reduce((n, el, i) => (el.getBoundingClientRect().top <= innerHeight * 0.45 ? i : n), 0))
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [visiting])
  return (
    <div className={(reduced ? 'quiet ' : '') + (visiting ? 'gallery' : 'showtime')}>
      <Controls {...{ go, personal, current, onEdit, reduced, quiet, system, replay, visiting }} />
      {!visiting && (
        <Prologue
          key={run}
          {...{ personal, reduced }}
          finish={() => go(0, true)}
          prepare={() => setIntro('opening')}
        />
      )}
      {intro !== 'playing' && (
        <main key={'main-' + run} inert={!visiting}>
          <Cover {...{ go, reduced }} />
          <Possibilities {...{ word, setWord, go, reduced }} />
          <Little {...{ picked, pick, go, reduced }} />
          <Letter {...{ personal, go, reduced }} />
          <Press {...{ personal, picked, pick, go, reduced, word, setWord }} />
          <Celebration {...{ personal, word, reduced, replay }} />
        </main>
      )}
    </div>
  )
}
