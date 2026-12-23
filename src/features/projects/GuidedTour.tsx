import { ChevronLeft, ChevronRight, Play, Pause, X, Check } from 'lucide-react'
import { usePreferences } from '../../hooks/preferences'
import type { TourStep } from '../../types/project'
interface Props {
  steps: TourStep[]
  index: number
  playing: boolean
  go: (index: number) => void
  toggle: () => void
  stop: () => void
}
export function GuidedTour({ steps, index, playing, go, toggle, stop }: Props) {
  const es = usePreferences().lang === 'es'
  const end = index === steps.length - 1
  return (
    <div className="coach">
      <span aria-live="polite">
        <b>
          {index + 1}/{steps.length}
        </b>{' '}
        {steps[index].text[es ? 'es' : 'en']}
      </span>
      <div>
        <button
          className="square"
          disabled={!index}
          aria-label={es ? 'Paso anterior' : 'Previous step'}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="square"
          aria-label={playing ? (es ? 'Pausar' : 'Pause') : es ? 'Continuar' : 'Resume'}
          onClick={toggle}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button
          className="square"
          aria-label={end ? (es ? 'Finalizar' : 'Finish') : es ? 'Paso siguiente' : 'Next step'}
          onClick={() => (end ? stop() : go(index + 1))}
        >
          {end ? <Check /> : <ChevronRight />}
        </button>
        <button
          className="square"
          aria-label={es ? 'Salir del recorrido' : 'Exit tour'}
          onClick={stop}
        >
          <X />
        </button>
      </div>
    </div>
  )
}
