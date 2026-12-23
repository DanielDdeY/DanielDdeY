import { Workflow, ChevronRight } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { Metric } from '../components'
import { gpuNames } from '../model'
export default function Home() {
  const {
    tx,
    reading: r,
    rows,
    isLinux,
    offline,
    nd,
    mb,
    navigate,
    showFlow,
    architecture,
  } = useMonitor()
  return (
    <>
      <p>
        {tx(
          'Resumen del equipo y sus procesos. Las lecturas se actualizan automáticamente.',
          'System and process overview. Readings update automatically.',
        )}
      </p>
      <Anchor name="device" className="mc-panel mc-row">
        <div>
          <b>{tx('Equipo detectado', 'Detected system')}</b>
          <small>CPU · Intel® Core™ i7 · {r.capacity} GiB RAM</small>
          <small>2 GPU · {gpuNames.join(' + ')}</small>
        </div>
        {architecture ? (
          <button className="mc-btn" onClick={() => showFlow(isLinux ? 'linux' : 'windows')}>
            <Workflow size={15} />
            {tx('Ver flujo del sistema', 'View system flow')}
          </button>
        ) : (
          <button className="mc-btn" onClick={() => navigate('history')}>
            {tx('Ver historial', 'View history')}
            <ChevronRight size={15} />
          </button>
        )}
      </Anchor>
      <Anchor name="load" className="mc-grid two">
        <Metric
          label={tx('Uso CPU', 'CPU usage')}
          value={r.usage + ' %'}
          level={r.usage}
          note={isLinux ? '/proc/stat' : 'Windows · GetSystemTimes'}
        />
        <Metric
          label={tx('RAM en uso', 'RAM in use')}
          value={r.ram.toFixed(1) + ' GiB'}
          level={r.percent}
          note={r.percent.toFixed(1) + ' % ' + tx('de ', 'of ') + r.capacity + ' GiB'}
        />
      </Anchor>
      <div className="mc-grid">
        <Metric
          label={tx('Temperatura CPU', 'CPU temperature')}
          value={offline ? nd : r.temp.toFixed(1) + ' °C'}
          note={
            isLinux
              ? 'hwmon'
              : offline
                ? tx('Sin proveedor', 'No provider')
                : 'LibreHardwareMonitor'
          }
        />
        <Metric
          label={tx('Potencia CPU', 'CPU power')}
          value={isLinux || offline ? nd : r.power.toFixed(1) + ' W'}
          note={
            isLinux
              ? tx('RAPL sin acceso', 'RAPL unavailable')
              : tx('Paquete de CPU', 'CPU package')
          }
        />
        <Metric
          label={tx('Procesos listados', 'Listed processes')}
          value={String(rows.length)}
          note={(isLinux ? 'RSS' : 'Working Set') + ' · ' + mb + ' MiB'}
        />
      </div>
      <Anchor name="missing" className="mc-panel">
        <div className="mc-row">
          <b>{tx('Adaptadores gráficos', 'Graphics adapters')}</b>
          <button className="mc-link" onClick={() => navigate('gpu')}>
            {tx('Ver detalles', 'View details')} →
          </button>
        </div>
        <div className="mc-adapter">
          <span>
            {gpuNames[0]}
            <small>NVML</small>
          </span>
          <strong>
            {r.gpuTemp} °C · {r.gpuLoad} %
          </strong>
        </div>
        <div className="mc-adapter">
          <span>
            {gpuNames[1]}
            <small>{isLinux ? 'PCI' : 'IGCL · LHM'}</small>
          </span>
          <strong className="mc-warn">
            {nd} · {tx('Sin sensor propio', 'No dedicated sensor')}
          </strong>
        </div>
      </Anchor>
      <small>
        {tx(
          'La RAM incluye todo el equipo. La suma de los procesos listados solo cubre esta muestra.',
          'RAM covers the entire system. Process totals only include the listed sample.',
        )}
      </small>
    </>
  )
}
