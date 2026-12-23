import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { Metric, Chart } from '../components'
export default function Ram() {
  const { tx, reading: r, isLinux, mb, navigate } = useMonitor()
  return (
    <>
      <p>
        {tx(
          'Memoria física del equipo, capacidad total, uso actual y espacio disponible.',
          'Physical memory, total capacity, current usage and available space.',
        )}
      </p>
      <Anchor name="ram" className="mc-grid two">
        <Metric label={tx('RAM física total', 'Total physical RAM')} value={r.capacity + ' GiB'} />
        <Metric label={tx('RAM en uso', 'RAM in use')} value={r.ram.toFixed(1) + ' GiB'} />
        <Metric
          label={tx('RAM disponible', 'Available RAM')}
          value={(r.capacity - r.ram).toFixed(1) + ' GiB'}
        />
        <Metric
          label={tx('Uso de RAM', 'RAM usage')}
          value={r.percent.toFixed(1) + ' %'}
          level={r.percent}
        />
      </Anchor>
      <div className="mc-grid two">
        <Chart field="percent" title={tx('Uso de RAM', 'RAM usage')} />
        <div className="mc-panel mc-stack">
          <b>{isLinux ? '/proc/meminfo' : 'Windows'}</b>
          <p>
            {tx('Los procesos de la lista suman ', 'Listed processes account for ')}
            {mb} MiB.{' '}
            {tx(
              'La memoria del sistema incluye también el núcleo y otros servicios.',
              'System memory also includes the kernel and other services.',
            )}
          </p>
          <button className="mc-btn" onClick={() => navigate('processes')}>
            {tx('Ver procesos', 'View processes')} →
          </button>
        </div>
      </div>
    </>
  )
}
