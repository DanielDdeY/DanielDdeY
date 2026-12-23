import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { Metric, Chart } from '../components'
export default function Cpu() {
  const { tx, reading: r, history, isLinux, offline, nd, toggleHelper } = useMonitor()
  const valid = history.filter((s) => !s.unavailable).map((s) => s.temp)
  return (
    <>
      <p>
        {tx(
          'Lecturas independientes. Un sensor ausente no oculta los demás.',
          'Readings are independent. One missing sensor does not hide the others.',
        )}
      </p>
      <Anchor name="helper" className="mc-panel mc-row">
        <div>
          <b>{tx('Fabricante', 'Manufacturer')} · Intel</b>
          <small>
            {isLinux
              ? '/proc/stat · hwmon · RAPL'
              : 'GetSystemTimes · LibreHardwareMonitor · PawnIO'}
          </small>
          <small className={offline || isLinux ? 'mc-warn' : 'mc-ok'}>
            {isLinux
              ? tx(
                  'Sin permiso de lectura de potencia en este ejemplo.',
                  'Power readings are unavailable in this example.',
                )
              : offline
                ? tx('Helper sin conexión. Reintentando…', 'Helper offline. Retrying…')
                : tx('Helper conectado', 'Helper connected')}
          </small>
        </div>
        {!isLinux && (
          <button className="mc-btn" onClick={toggleHelper}>
            {offline
              ? tx('Simular recuperación', 'Simulate recovery')
              : tx('Simular desconexión', 'Simulate disconnection')}
          </button>
        )}
      </Anchor>
      <div className="mc-grid">
        <Metric
          label={tx('Temperatura CPU', 'CPU temperature')}
          value={offline ? nd : r.temp.toFixed(1) + ' °C'}
        />
        <Metric label={tx('Uso CPU', 'CPU usage')} value={r.usage + ' %'} level={r.usage} />
        <Metric
          label={tx('Potencia del paquete', 'Package power')}
          value={isLinux || offline ? nd : r.power.toFixed(1) + ' W'}
        />
      </div>
      <div className="mc-grid two">
        <Chart field="temp" title={tx('Temperatura CPU', 'CPU temperature')} />
        <Chart field="usage" title={tx('Uso de CPU', 'CPU usage')} />
      </div>
      <div className="mc-panel mc-row">
        <b>{tx('Últimos 30 sondeos', 'Last 30 samples')}</b>
        <span>
          {tx('Máximo', 'Peak')} · {valid.length ? Math.max(...valid).toFixed(1) + ' °C' : nd}
        </span>
        <span>
          {tx('Promedio', 'Average')} ·{' '}
          {valid.length ? (valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(1) + ' °C' : nd}
        </span>
      </div>
    </>
  )
}
