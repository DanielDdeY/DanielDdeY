import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { Metric } from '../components'
import { gpuNames } from '../model'
export default function Gpu() {
  const { tx, reading: r, isLinux, nd } = useMonitor()
  return (
    <>
      <p>
        {tx(
          'Cada GPU detectada aparece por separado, incluida la integrada.',
          'Detected GPUs are shown separately, including integrated graphics.',
        )}
      </p>
      <Anchor name="provider" className="mc-panel mc-stack">
        <b>GPU 0 · {gpuNames[0]}</b>
        <small>NVIDIA · NVML</small>
        <div className="mc-grid">
          <Metric label={tx('Temperatura', 'Temperature')} value={r.gpuTemp + ' °C'} />
          <Metric label={tx('Uso', 'Usage')} value={r.gpuLoad + ' %'} level={r.gpuLoad} />
          <Metric label={tx('Potencia GPU', 'GPU power')} value={r.gpuPower + ' W'} />
          <Metric label={tx('Ventilador', 'Fan')} value={isLinux ? nd : '1240 RPM'} />
          <Metric label={tx('VRAM usada', 'Used VRAM')} value="3.2 GiB" />
          <Metric label={tx('VRAM total', 'Total VRAM')} value="12 GiB" />
        </div>
      </Anchor>
      <div className="mc-panel mc-stack">
        <b>GPU 1 · {gpuNames[1]}</b>
        <small>Intel · {isLinux ? 'PCI' : 'IGCL / LibreHardwareMonitor'}</small>
        <div className="mc-grid">
          {[tx('Temperatura', 'Temperature'), tx('Uso', 'Usage'), tx('Ventilador', 'Fan')].map(
            (s) => (
              <Metric key={s} label={s} value={nd} />
            ),
          )}
        </div>
        <small>
          {tx(
            'Detectar el adaptador no garantiza que tenga sensores independientes.',
            'A detected adapter may lack independent sensors.',
          )}
        </small>
      </div>
    </>
  )
}
