import { useState, useRef } from 'react'
import { PuppyBadge } from '../art/Pup'
import { chapters, sample } from '../content'

function Sound() {
  const player = useRef(null)
  const [on, set] = useState(false)
  const [error, fail] = useState(false)
  function toggle() {
    const audio = player.current
    fail(false)
    if (audio.paused) {
      audio.play().catch((e) => {
        if (e.name !== 'AbortError') {
          fail(true)
        }
      })
    } else {
      audio.pause()
    }
  }
  return (
    <>
      <audio
        ref={player}
        src="./nocturne.mp3"
        loop
        preload="none"
        onPlay={() => set(true)}
        onPause={() => set(false)}
      />
      <button className="sound" aria-pressed={on} onClick={toggle} aria-label="Sound">
        <span className="wave" aria-hidden="true">
          {[6, 14, 21, 11, 17, 7].map((h, i) => (
            <i key={i} style={{ height: h, animationDelay: -i * 0.24 + 's' }} />
          ))}
        </span>
        <span>{error ? 'Retry audio' : on ? 'Sound on' : 'Sound off'}</span>
      </button>
    </>
  )
}

export function Controls({ current, go, personal, onEdit, reduced, system, quiet, replay, visiting }) {
  const dialog = useRef(null)
  const [editing, edit] = useState(false)
  const [notice, setNotice] = useState('')
  function close() {
    dialog.current.close()
  }
  function submit(e) {
    e.preventDefault()
    const values = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim() || sample[k]]))
    onEdit(values)
    close()
    requestAnimationFrame(() => (visiting ? go(4, true) : replay()))
  }
  return (
    <>
      <header data-room={current}>
        <button
          className="brand"
          onClick={() => (visiting ? go(0) : replay())}
          aria-label={visiting ? 'Return to exhibition cover' : 'Restart birthday greeting'}
        >
          <PuppyBadge />
          <strong>Birthday Club</strong>
        </button>
        <div className="tools">
          <Sound />
          <button
            className="menu"
            aria-label="Open menu"
            onClick={() => {
              edit(false)
              dialog.current.showModal()
            }}
          >
            Index{' '}
            <span>
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label="Exhibition index"
        onClick={(e) => {
          if (e.target === dialog.current) close()
        }}
      >
        <div className="drawer">
          <button className="close" aria-label="Close menu" onClick={close}>
            ×
          </button>
          {!editing ? (
            <>
              <p className="label">Exhibition index</p>
              <nav>
                <button
                  onClick={() => {
                    close()
                    replay()
                  }}
                  aria-current={!visiting ? 'step' : undefined}
                >
                  <small>✳</small>Birthday surprise
                </button>
                {chapters.map(([id, name], i) => (
                  <button
                    key={id}
                    aria-current={visiting && current === i ? 'step' : undefined}
                    onClick={() => {
                      close()
                      go(i, true)
                    }}
                  >
                    <small>0{i + 1}</small>
                    {name}
                  </button>
                ))}
              </nav>
              <label className="motion">
                <input
                  type="checkbox"
                  checked={reduced}
                  disabled={system}
                  onChange={(e) => quiet(e.target.checked)}
                />{' '}
                Reduce motion
              </label>
              {!window.voyageGift && (
                <button
                  className="pill"
                  onClick={() => {
                    edit(true)
                    setNotice('')
                  }}
                >
                  Personalize
                </button>
              )}
            </>
          ) : (
            <form onSubmit={submit}>
              <p className="label">Personalize</p>
              <label>
                Birthday name
                <input
                  name="recipient"
                  maxLength={44}
                  placeholder="Recipient’s name"
                  defaultValue={personal.recipient}
                />
              </label>
              <label>
                Letter
                <textarea name="message" maxLength={3000} rows={6} defaultValue={personal.message} />
              </label>
              <label>
                Sign-off
                <input name="sender" maxLength={60} placeholder="Your name" defaultValue={personal.sender} />
              </label>
              <label>
                Postscript (optional)
                <input name="details" maxLength={180} defaultValue={personal.details} />
              </label>
              <p>Preview changes stay in this browser. Save a copy to share your greeting.</p>
              <div className="actions">
                <button className="pill">Preview</button>
                <button
                  className="pill"
                  type="button"
                  onClick={async (e) => {
                    const data = Object.fromEntries(
                      [...new FormData(e.currentTarget.form)].map(([k, v]) => [k, v.trim() || sample[k]]),
                    )
                    setNotice('Preparing your copy…')
                    try {
                      const { saveGift } = await import('../gift')
                      await saveGift(data)
                      setNotice('Your HTML copy is ready. Open it in a browser to play.')
                    } catch {
                      setNotice('Couldn’t prepare the file. Check your connection and try again.')
                    }
                  }}
                >
                  Save HTML
                </button>
              </div>
              <p role="status">{notice}</p>
              <button type="button" onClick={() => edit(false)}>
                Back to index
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
