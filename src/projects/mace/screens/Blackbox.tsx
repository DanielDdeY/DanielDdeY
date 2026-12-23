import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import { clock } from '../model'
export default function Blackbox() {
  const { tx, closed, isLinux, navigate } = useMonitor()
  const [only, setOnly] = useState(false)
  const entries = [
    ...closed.map(({ time, row }) => [
      clock(time),
      tx('Proceso', 'Process'),
      row.name + ' · ' + tx('Finalización simulada', 'Simulated termination'),
    ]),
    ['14:32:21', tx('Alerta', 'Alert'), 'frozen-app.exe · ' + tx('No responde', 'Unresponsive')],
    ['14:32:18', 'CPU', '54.2 °C · 31 %'],
    ['14:32:16', 'GPU', 'NVIDIA · 58 °C'],
    ['14:32:12', tx('Sesión', 'Session'), tx('Inicio del monitoreo', 'Monitoring started')],
  ]
  return (
    <>
      <p>
        {tx(
          'Consulta las lecturas y los avisos guardados por la Caja Negra.',
          'Review readings and alerts saved in the black box.',
        )}
      </p>
      <Anchor name="events" className="mc-stack">
        {isLinux ? (
          <div className="mc-panel mc-stack">
            <b className="mc-warn">
              {tx('Caja Negra inactiva en Linux', 'Black box inactive on Linux')}
            </b>
            <p>
              {tx(
                'Puedes consultar las gráficas de la sesión. Esta versión no guarda un registro persistente.',
                'Session charts are available. This version does not save a persistent event log.',
              )}
            </p>
            <button className="mc-btn" onClick={() => navigate('history')}>
              {tx('Ver historial', 'View history')}
            </button>
          </div>
        ) : (
          <>
            <div className="mc-panel mc-stack">
              <b>{tx('Sesiones guardadas', 'Saved sessions')}</b>
              <div>{tx('Sesión de ejemplo', 'Sample session')} · 14:32:12</div>
              <small>
                {tx('Registros', 'Records')} · {entries.length} / {tx('Perdidos', 'Lost')} · 0 /{' '}
                {tx('Huecos', 'Gaps')} · 0
              </small>
            </div>
            <label className="mc-check">
              <input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />
              {tx('Solo eventos y pérdidas', 'Events and losses only')}
            </label>
            <div className="mc-table">
              <table>
                <thead>
                  <tr>
                    {[tx('Hora', 'Time'), tx('Tipo', 'Type'), tx('Detalle', 'Details')].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {entries
                    .filter((row) => !only || !['CPU', 'GPU'].includes(row[1]))
                    .map((row) => (
                      <tr key={row.join()}>
                        {row.map((s, i) => (
                          <td key={i}>{s}</td>
                        ))}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <small>
              {tx(
                'Esta sesión de ejemplo se descarta al salir de la ficha.',
                'The sample session is discarded when you leave the project.',
              )}
            </small>
          </>
        )}
      </Anchor>
    </>
  )
}
