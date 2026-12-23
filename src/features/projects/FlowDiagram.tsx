import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, RotateCcw, X } from 'lucide-react'
import type { Flow } from '../../types/project'
import { techName } from '../../data/technologies'
import { usePreferences } from '../../hooks/preferences'

export function FlowDiagram({ flow, close }: { flow: Flow; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { lang } = usePreferences()
  const es = lang === 'es'
  const reduce = useReducedMotion()
  const last = flow.steps.length - 1
  const [current, setCurrent] = useState(reduce ? last : 0)
  useLayoutEffect(() => {
    const el = dialog.current!
    const opener = document.activeElement
    el.showModal()
    return () => {
      el.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    if (current >= last || reduce) return
    const timer = setTimeout(() => setCurrent(current + 1), 1700)
    return () => clearTimeout(timer)
  }, [current, last, reduce])
  return (
    <dialog
      ref={dialog}
      className="flow"
      aria-labelledby="flow-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div>
        <div className="flow-top">
          <button
            className="square float-right"
            aria-label={es ? 'Cerrar flujo' : 'Close flow'}
            onClick={close}
          >
            <X />
          </button>
          <small>
            {es ? 'Arquitectura · flujo ilustrativo' : 'Architecture · illustrative flow'}
          </small>
          <h2 id="flow-title">{flow.title[lang]}</h2>
        </div>
        <ol>
          {flow.steps.map((step, i) => (
            <motion.li
              key={i}
              initial={false}
              animate={{ opacity: reduce || i <= current ? 1 : 0.62 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className={reduce || i <= current ? 'lit' : ''}
              aria-current={current === i ? 'step' : undefined}
            >
              <span>{i + 1}</span>
              <div>
                <small>
                  {step.layer[lang]}
                  {step.techId ? ' · ' + techName(step.techId) : ''}
                </small>
                <h3>{step.label[lang]}</h3>
                <p>{step.description[lang]}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        {!reduce && (
          <button className="btn" onClick={() => setCurrent(current === last ? 0 : current + 1)}>
            {current === last ? (
              <>
                <RotateCcw size={16} />
                {es ? 'Repetir' : 'Replay'}
              </>
            ) : (
              <>
                {es ? 'Siguiente' : 'Next'}
                <ArrowRight size={16} />
              </>
            )}
          </button>
        )}
      </div>
    </dialog>
  )
}
