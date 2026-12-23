import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { Chart, GpuSelect } from '../components'
export default function History() {
  const { tx } = useMonitor()
  return (
    <>
      <p>
        {tx(
          'Últimos 30 sondeos simulados. Los huecos indican lecturas no disponibles.',
          'Last 30 simulated samples. Gaps indicate missing readings.',
        )}
      </p>
      <Anchor name="series" className="mc-grid two">
        <Chart title={tx('Uso de CPU', 'CPU usage')} field="usage" />
        <Chart title={tx('Temperatura CPU', 'CPU temperature')} field="temp" />
      </Anchor>
      <GpuSelect />
      <div className="mc-grid two">
        <Chart title={tx('Temperatura GPU', 'GPU temperature')} field="gpuTemp" />
        <Chart title={tx('Uso GPU', 'GPU usage')} field="gpuLoad" />
      </div>
    </>
  )
}
