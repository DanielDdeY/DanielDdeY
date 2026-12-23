import { createContext, useContext, useState, useEffect } from 'react'
import { useReducedMotion } from 'motion/react'
import { useViewer } from '../../features/projects/viewer'
import { usePreferences } from '../../hooks/preferences'
import { inventory, sample, type System, type ProcessRow } from './model'
export function useMonitorState() {
  const { lang } = usePreferences()
  const viewer = useViewer()
  const reduced = useReducedMotion()
  const [manual, setManual] = useState<boolean>()
  const playing = manual ?? !reduced
  const [system, setSystem] = useState<System>('Windows')
  const isLinux = system === 'Linux'
  const [tick, setTick] = useState(30)
  const [closed, setClosed] = useState<{ row: ProcessRow; time: number }[]>([])
  const [gpu, setGpu] = useState(0)
  const [outages, setOutages] = useState<{ from: number; to?: number }[]>([])
  const offline = !isLinux && outages.some((g) => g.to === undefined)
  function toggleHelper() {
    if (isLinux) return
    if (offline)
      setOutages((prev) => prev.map((g) => (g.to === undefined ? { ...g, to: tick + 1 } : g)))
    else
      setOutages((prev) => [...prev.filter((g) => !g.to || g.to > tick - 30), { from: tick + 1 }])
    setTick((t) => t + 1)
  }
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setTick((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [playing])
  const history = Array.from({ length: 30 }, (_, i) => {
    const n = tick - 29 + i
    return {
      ...sample(n, isLinux),
      unavailable: !isLinux && outages.some((g) => n >= g.from && n < (g.to ?? Infinity)),
    }
  })
  const rows = inventory(
    isLinux,
    closed.map((event) => event.row),
  )
  const mb = rows.reduce((total, row) => total + row.mb, 0)
  const es = lang === 'es'
  const tx = (spanish: string, english: string) => (es ? spanish : english)
  return {
    ...viewer,
    lang,
    tx,
    system,
    setSystem,
    isLinux,
    tick,
    playing,
    setManual,
    closed,
    setClosed,
    rows,
    mb,
    history,
    reading: history[29],
    offline,
    toggleHelper,
    gpu,
    setGpu,
    nd: tx('N/D', 'N/A'),
  }
}
export const MonitorContext = createContext<ReturnType<typeof useMonitorState> | null>(null)
export function useMonitor() {
  const m = useContext(MonitorContext)
  if (!m) throw new Error('Missing MACE shell')
  return m
}
