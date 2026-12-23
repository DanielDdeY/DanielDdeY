import { useEffect, useLayoutEffect, useRef, useState, useId, type PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'
import { X, Workflow } from 'lucide-react'
import { usePreferences } from '../../hooks/preferences'
import { techName } from '../../data/technologies'
import { useViewer } from './viewer'
import type { Hotspot } from '../../types/project'

export function Anchor({
  name,
  children,
  className = '',
}: PropsWithChildren<{ name: string; className?: string }>) {
  const { screen, architecture, highlight } = useViewer()
  const point = screen.hotspots.find((h) => h.anchor === name)
  const active = point && highlight === point.id
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    const frame = requestAnimationFrame(() =>
      box.current?.scrollIntoView?.({ block: 'center', inline: 'nearest' }),
    )
    return () => cancelAnimationFrame(frame)
  }, [active])
  return (
    <div
      data-hotspot={name}
      className={'anchor ' + className + (active ? ' highlighted' : '')}
      ref={box}
    >
      {children}
      {architecture && point && (
        <Marker point={point} number={screen.hotspots.indexOf(point) + 1} />
      )}
    </div>
  )
}

function Marker({ point, number }: { point: Hotspot; number: number }) {
  const { lang } = usePreferences()
  const { pause, showFlow } = useViewer()
  const [opened, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const id = useId()
  function close() {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }
  useLayoutEffect(() => {
    if (!opened) return
    const el = pop.current!,
      btn = trigger.current!
    function place() {
      const r = btn.getBoundingClientRect()
      const top = r.bottom + 10
      el.style.left =
        Math.max(10, Math.min(innerWidth - el.offsetWidth - 10, r.right - el.offsetWidth + 10)) +
        'px'
      el.style.top =
        Math.max(
          10,
          Math.min(
            innerHeight - el.offsetHeight - 10,
            top + el.offsetHeight < innerHeight ? top : r.top - el.offsetHeight - 10,
          ),
        ) + 'px'
    }
    function dismiss(e: Event) {
      if (!el.contains(e.target as Node) && !btn.contains(e.target as Node)) setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    place()
    el.focus({ preventScroll: true })
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [opened])
  return (
    <>
      <button
        className="marker"
        type="button"
        ref={trigger}
        aria-expanded={opened}
        aria-controls={opened ? id : undefined}
        aria-label={point.label[lang]}
        onClick={() => {
          pause()
          setOpen(!opened)
        }}
      >
        {number}
      </button>
      {opened &&
        createPortal(
          <div
            className="tech-pop"
            id={id}
            ref={pop}
            tabIndex={-1}
            role="dialog"
            aria-label={point.label[lang]}
          >
            <button
              className="square float-right"
              aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
              onClick={close}
            >
              <X />
            </button>
            <small>{point.techIds.map(techName).join(' · ')}</small>
            <h3>{point.label[lang]}</h3>
            <p>{point.explanation[lang]}</p>
            <strong>{lang === 'es' ? 'En la aplicación original' : 'In the original app'}</strong>
            <p>{point.realWorld[lang]}</p>
            {point.flowId && (
              <button
                className="btn primary"
                onClick={() => {
                  close()
                  showFlow(point.flowId!)
                }}
              >
                <Workflow size={17} />
                {lang === 'es' ? 'Ver flujo' : 'View flow'}
              </button>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
