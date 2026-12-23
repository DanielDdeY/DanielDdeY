import { Fragment, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Layers, MousePointer2, Play, RotateCcw } from 'lucide-react'
import { frames } from '../../components/frames/Frames'
import type { Project } from '../../types/project'
import { usePreferences } from '../../hooks/preferences'
import { ViewerContext } from './viewer'
import { GuidedTour } from './GuidedTour'
import { FlowDiagram } from './FlowDiagram'
import './viewer.css'
export function ProjectViewer({ project }: { project: Project }) {
  const { lang } = usePreferences(),
    es = lang === 'es'
  const [current, select] = useState(project.screens[0].id)
  const [architecture, setArchitecture] = useState(false)
  const [generation, reset] = useState(0)
  const [flowId, setFlow] = useState('')
  const [index, setIndex] = useState(-1)
  const [playing, play] = useState(false)
  const reduce = useReducedMotion()
  const step = project.tour[index]
  const screen = project.screens.find((s) => s.id === current)!
  const Screen = screen.component,
    Frame = frames[project.frame],
    Shell = project.shell ?? Fragment
  const flow = project.flows.find((f) => f.id === flowId)
  const start = useRef<HTMLDivElement>(null)
  const previous = useRef(false)
  function stop() {
    setIndex(-1)
    play(false)
    setArchitecture(previous.current)
  }
  function navigate(id: string) {
    if (step) stop()
    select(id)
    start.current?.scrollIntoView?.({ block: 'start', behavior: 'instant' })
  }
  function go(i: number) {
    setIndex(i)
    select(project.tour[i].screenId)
  }
  function begin() {
    previous.current = architecture
    setArchitecture(true)
    go(0)
    play(!reduce)
  }
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index === project.tour.length - 1) stop()
      else {
        setIndex(index + 1)
        select(project.tour[index + 1].screenId)
      }
    }, 60000 / project.tour.length)
    return () => clearTimeout(timer)
  }, [playing, index, project.tour])
  return (
    <div className="viewer" ref={start}>
      <div className="dock">
        <div className="tools">
          <div className="modes">
            <button
              aria-pressed={!architecture}
              onClick={() => {
                if (step) stop()
                setArchitecture(false)
              }}
            >
              <MousePointer2 size={16} />
              {es ? 'Vista Usuario' : 'User view'}
            </button>
            <button
              aria-pressed={architecture}
              onClick={() => {
                if (step) stop()
                setArchitecture(true)
              }}
            >
              <Layers size={16} />
              {es ? 'Vista Arquitectura' : 'Architecture view'}
            </button>
          </div>
          {!step && project.tour.length > 0 && (
            <button className="tour-start" onClick={begin}>
              <Play size={15} />
              {es ? 'Recorrido de 60 s' : '60-second tour'}
            </button>
          )}
          <button
            className="square"
            title={es ? 'Reiniciar maqueta' : 'Reset demo'}
            aria-label={es ? 'Reiniciar maqueta' : 'Reset demo'}
            onClick={() => {
              navigate(project.screens[0].id)
              reset(generation + 1)
            }}
          >
            <RotateCcw />
          </button>
        </div>
        {step && (
          <GuidedTour
            steps={project.tour}
            index={index}
            playing={playing}
            go={go}
            toggle={() => play(!playing)}
            stop={stop}
          />
        )}
        <div className="viewer-note">
          <span>{es ? 'Maqueta con datos ficticios' : 'Demo with fictional data'}</span>
          {architecture && !step && (
            <span>{es ? 'Pulsa los puntos numerados' : 'Select a numbered point'}</span>
          )}
        </div>
      </div>
      <Frame title={project.title}>
        <ViewerContext.Provider
          value={{
            screen,
            architecture,
            highlight: step?.hotspotId,
            navigate,
            showFlow: (id) => {
              play(false)
              setFlow(id)
            },
            pause: () => play(false),
          }}
        >
          <Suspense
            fallback={
              <div className="p-8" role="status">
                {es ? 'Cargando…' : 'Loading…'}
              </div>
            }
          >
            <Shell key={generation}>
              <Suspense
                fallback={
                  <div className="p-8" role="status">
                    …
                  </div>
                }
              >
                <Screen />
              </Suspense>
            </Shell>
          </Suspense>
        </ViewerContext.Provider>
      </Frame>
      {project.screens.length > 1 && (
        <div className="screen-list">
          {project.screens.map((s) => (
            <button
              aria-label={(es ? 'Pantalla: ' : 'Screen: ') + s.title[lang]}
              key={s.id}
              aria-pressed={current === s.id}
              onClick={() => navigate(s.id)}
            >
              {s.title[lang]}
            </button>
          ))}
        </div>
      )}
      {flow && <FlowDiagram flow={flow} close={() => setFlow('')} />}
    </div>
  )
}
