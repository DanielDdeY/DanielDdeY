import type { PropsWithChildren } from 'react'
import {
  LayoutGrid,
  Cpu,
  Gpu,
  MemoryStick,
  List,
  ChartLine,
  TriangleAlert,
  Briefcase,
  Scan,
  Pause,
  Play,
} from 'lucide-react'
import { MonitorContext, useMonitorState } from './monitor'
import { clock } from './model'
import { mace } from './project'
import './mace.css'
const icons = [LayoutGrid, Cpu, Gpu, MemoryStick, List, ChartLine, TriangleAlert, Briefcase, Scan]
export default function Shell({ children }: PropsWithChildren) {
  const m = useMonitorState()
  const { tx, system, screen, lang, navigate, isLinux } = m
  return (
    <MonitorContext.Provider value={m}>
      <div className="mc-frame">
        <div className="mc-window">
          <div className="mc-side">
            <div className="mc-brand">
              <b>MACE</b>
              <div>{tx('Monitor de sistema', 'System monitor')}</div>
              <small>
                {tx('Datos simulados', 'Simulated data')} · {system}
              </small>
            </div>
            <div
              className="mc-switch"
              role="group"
              aria-label={tx('Sistema operativo', 'Operating system')}
            >
              {(['Windows', 'Linux'] as const).map((os) => (
                <button key={os} aria-pressed={system === os} onClick={() => m.setSystem(os)}>
                  {os}
                </button>
              ))}
            </div>
            <nav aria-label={tx('Secciones de MACE', 'MACE sections')}>
              {mace.screens.map((s, i) => {
                const Icon = icons[i]
                return (
                  <button
                    key={s.id}
                    aria-pressed={s.id === screen.id}
                    onClick={() => navigate(s.id)}
                  >
                    <Icon size={17} />
                    {s.title[lang]}
                  </button>
                )
              })}
            </nav>
          </div>
          <div className="mc-main" key={system}>
            <div className="mc-head">
              <h3>{screen.title[lang]}</h3>
              <button
                className="mc-feed"
                aria-label={
                  m.playing
                    ? tx('Pausar lecturas', 'Pause readings')
                    : tx('Reanudar lecturas', 'Resume readings')
                }
                onClick={() => m.setManual(!m.playing)}
              >
                {m.playing ? <Pause size={13} /> : <Play size={13} />}
                {clock(m.tick)}
              </button>
            </div>
            <div className="mc-body">{children}</div>
            <div className="mc-bottom">
              <span>{isLinux ? 'Linux x86_64' : 'Windows 10/11 x64'}</span>
              <span>
                {tx('Vista previa sin acceso al equipo', 'Preview without device access')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </MonitorContext.Provider>
  )
}
