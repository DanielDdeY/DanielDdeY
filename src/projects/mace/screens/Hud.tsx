import { useRef, useState } from 'react'
import { GripHorizontal, X } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { GpuSelect } from '../components'
export default function Hud() {
  const { tx, reading: r, offline, nd, isLinux, gpu } = useMonitor()
  const [opacity, change] = useState(85)
  const [enabled, toggle] = useState(true)
  const [fields, show] = useState([true, true, false, true, true, false, false, true, true])
  const [pos, move] = useState({ x: 50, y: 50 })
  const drag = useRef<{ x: number; y: number } | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const hud = useRef<HTMLDivElement>(null)
  const usage = tx('Uso (%)', 'Usage (%)'),
    temperature = tx('Temperatura (°C)', 'Temperature (°C)'),
    power = tx('Potencia (W)', 'Power (W)')
  const values = [
    r.usage + ' %',
    offline ? nd : r.temp.toFixed(1) + ' °C',
    isLinux || offline ? nd : r.power.toFixed(1) + ' W',
    gpu ? nd : r.gpuLoad + ' %',
    gpu ? nd : r.gpuTemp + ' °C',
    gpu ? nd : r.gpuPower + ' W',
    gpu ? nd : '3.2 GiB',
    r.ram.toFixed(1) + ' GiB',
    r.percent.toFixed(1) + ' %',
  ]
  const groups = [
    { name: 'CPU', keys: [0, 1, 2] },
    { name: 'GPU', keys: [3, 4, 5, 6] },
    { name: 'RAM', keys: [7, 8] },
  ]
  const labels = [
    usage,
    temperature,
    power,
    usage,
    temperature,
    power,
    tx('VRAM usada', 'Used VRAM'),
    tx('Memoria usada', 'Used memory'),
    usage,
  ]
  function setPosition(x: number, y: number) {
    move({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) })
  }
  return (
    <>
      <p>
        {tx(
          'Selecciona las métricas y arrastra el HUD por su borde superior dentro de la vista previa.',
          'Choose metrics and drag the HUD by its top edge inside the preview.',
        )}
      </p>
      <div className="mc-panel mc-stack">
        <label className="mc-check">
          <input type="checkbox" checked={enabled} onChange={(e) => toggle(e.target.checked)} />
          {tx('Mostrar Micro-HUD sobre el escritorio', 'Show Micro-HUD on desktop')}
        </label>
        <div className="mc-grid">
          {groups.map((g) => (
            <fieldset key={g.name}>
              <legend>{g.name}</legend>
              {g.keys.map((k) => (
                <label key={k} className="mc-check">
                  <input
                    type="checkbox"
                    checked={fields[k]}
                    disabled={fields[k] && fields.filter(Boolean).length === 1}
                    onChange={() => show(fields.map((v, i) => (i === k ? !v : v)))}
                  />
                  {labels[k]}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <GpuSelect />
        <label className="mc-row">
          {tx('Opacidad del fondo', 'Background opacity')} · {opacity} %
          <input
            type="range"
            min="35"
            max="100"
            value={opacity}
            onChange={(e) => change(+e.target.value)}
          />
        </label>
      </div>
      <Anchor name="hud" className="mc-stack">
        <b>{tx('Previsualización en vivo', 'Live preview')}</b>
        <div className="mc-stage" ref={stage}>
          {enabled ? (
            <div
              className="mc-hud"
              ref={hud}
              style={{
                left: pos.x + '%',
                top: pos.y + '%',
                transform: 'translate(-' + pos.x + '%, -' + pos.y + '%)',
                backgroundColor: 'rgba(4,10,16,' + opacity / 100 + ')',
              }}
            >
              <div className="mc-row">
                <button
                  className="mc-handle"
                  aria-label={tx(
                    'Mover Micro-HUD con las flechas',
                    'Move Micro-HUD with arrow keys',
                  )}
                  onPointerDown={(e) => {
                    const rect = hud.current!.getBoundingClientRect()
                    drag.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
                    e.currentTarget.setPointerCapture(e.pointerId)
                  }}
                  onPointerMove={(e) => {
                    if (!drag.current) return
                    const bounds = stage.current!.getBoundingClientRect(),
                      box = hud.current!.getBoundingClientRect()
                    setPosition(
                      (100 * (e.clientX - bounds.left - drag.current.x)) /
                        Math.max(1, bounds.width - box.width),
                      (100 * (e.clientY - bounds.top - drag.current.y)) /
                        Math.max(1, bounds.height - box.height),
                    )
                  }}
                  onLostPointerCapture={() => {
                    drag.current = null
                  }}
                  onKeyDown={(e) => {
                    if (!e.key.startsWith('Arrow')) return
                    e.preventDefault()
                    setPosition(
                      pos.x + (e.key === 'ArrowRight' ? 10 : e.key === 'ArrowLeft' ? -10 : 0),
                      pos.y + (e.key === 'ArrowDown' ? 10 : e.key === 'ArrowUp' ? -10 : 0),
                    )
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) setPosition(50, 50)
                  }}
                >
                  <GripHorizontal size={15} />
                  MACE • MICRO-HUD
                </button>
                <button
                  aria-label={tx('Cerrar Micro-HUD', 'Close Micro-HUD')}
                  onClick={() => toggle(false)}
                >
                  <X size={15} />
                </button>
              </div>
              {groups.map((g) => {
                const visible = g.keys.filter((k) => fields[k])
                return visible.length ? (
                  <div key={g.name}>
                    {g.name} · {visible.map((k) => values[k]).join(' · ')}
                  </div>
                ) : null
              })}
            </div>
          ) : (
            <button className="mc-btn" onClick={() => toggle(true)}>
              {tx('Mostrar Micro-HUD', 'Show Micro-HUD')}
            </button>
          )}
        </div>
      </Anchor>
      <small>
        {tx('Superposición sobre juegos a pantalla completa', 'Overlay on full-screen games')} ·{' '}
        <span className="mc-warn">{tx('NO VERIFICADO', 'NOT VERIFIED')}</span>
      </small>
    </>
  )
}
