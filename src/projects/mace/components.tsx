import { useMonitor } from './monitor'
import { gpuNames, type Reading } from './model'
export function Metric({
  label,
  value,
  note,
  level,
}: {
  label: string
  value: string
  note?: string
  level?: number
}) {
  return (
    <div className="mc-metric">
      <b>{label}</b>
      <strong>{value}</strong>
      {level !== undefined && (
        <div className="mc-gauge">
          <i style={{ width: level + '%' }} />
        </div>
      )}
      {note && <small>{note}</small>}
    </div>
  )
}
export function GpuSelect() {
  const { tx, gpu, setGpu } = useMonitor()
  return (
    <label className="mc-row">
      {tx('GPU seleccionada', 'Selected GPU')}
      <select value={gpu} onChange={(e) => setGpu(Number(e.target.value))}>
        {gpuNames.map((name, i) => (
          <option key={name} value={i}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}
export function Chart({ field, title }: { field: keyof Reading; title: string }) {
  const { history, tx, nd, gpu } = useMonitor()
  const temperature = field === 'temp' || field === 'gpuTemp'
  const unavailable = field.startsWith('gpu') && gpu === 1
  const points = history.map((r, i) =>
    unavailable || (field === 'temp' && r.unavailable)
      ? null
      : { x: 9 + 10 * i, y: 108 - r[field], value: r[field] },
  )
  const unit = temperature ? '°C' : '%'
  const value = points.at(-1)
  const label = title + ' · ' + (value ? value.value + ' ' + unit : nd)
  return (
    <div className="mc-panel mc-chart">
      <div className="mc-row">
        <b>{title}</b>
        <strong>{value ? value.value + ' ' + unit : nd}</strong>
      </div>
      {unavailable ? (
        <div className="mc-missing">{tx('Sin sensor propio', 'No dedicated sensor')}</div>
      ) : (
        <svg viewBox="0 0 310 126" role="img" aria-label={label}>
          {[8, 33, 58, 83, 108].map((y) => (
            <line key={y} x1="9" x2="299" y1={y} y2={y} />
          ))}
          {[9, 67, 125, 183, 241, 299].map((x) => (
            <line key={x} x1={x} x2={x} y1="8" y2="108" />
          ))}
          <path
            d={points
              .map((p, i) => (p ? (points[i - 1] ? 'L' : 'M') + p.x + ',' + p.y : ''))
              .join(' ')}
          />
          {points.map(
            (p) =>
              p && (
                <circle key={p.x} cx={p.x} cy={p.y} r="2.3">
                  <title>{p.value + ' ' + unit}</title>
                </circle>
              ),
          )}
          <text x="9" y="123">
            −29 s
          </text>
          <text x="299" y="123" textAnchor="end">
            {tx('Ahora', 'Now')}
          </text>
        </svg>
      )}
    </div>
  )
}
