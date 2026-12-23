import { TriangleAlert, CheckCircle2 } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
export default function Alerts() {
  const { tx, offline, rows, isLinux, navigate } = useMonitor()
  const hung = rows.find((r) => r.hung)
  return (
    <>
      <p>
        {tx(
          'Avisos informativos. MACE nunca finaliza procesos del usuario automáticamente.',
          'Informational alerts. MACE never automatically ends user processes.',
        )}
      </p>
      <Anchor name="alerts" className="mc-stack">
        {hung && (
          <div className="mc-panel mc-stack">
            <b className="mc-warn">
              <TriangleAlert size={17} />
              {tx('Ventana sin respuesta', 'Unresponsive window')}
            </b>
            <div>
              {hung.name} · PID {hung.pid}
            </div>
            <p>
              {tx(
                'La ventana no responde en varios sondeos consecutivos. Revisa el proceso antes de decidir si lo cierras.',
                'The window has not responded to several consecutive checks. Review the process before deciding whether to close it.',
              )}
            </p>
            <button className="mc-btn" onClick={() => navigate('processes')}>
              {tx('Revisar procesos', 'Review processes')} →
            </button>
          </div>
        )}
        {!hung && (
          <div className="mc-panel">
            <b className="mc-ok">
              <CheckCircle2 size={17} />
              {tx('Sin alertas activas', 'No active alerts')}
            </b>
          </div>
        )}
        <div className="mc-panel mc-stack">
          <b>{tx('Estado térmico', 'Thermal status')}</b>
          <div className="mc-row">
            <span>CPU</span>
            <span className={offline ? 'mc-warn' : 'mc-ok'}>
              {offline ? tx('N/D · Sin lectura', 'N/A · No reading') : 'Normal'}
            </span>
          </div>
          <div className="mc-row">
            <span>GPU · NVIDIA</span>
            <span className="mc-ok">Normal</span>
          </div>
        </div>
      </Anchor>
      {!isLinux && (
        <button className="mc-btn" onClick={() => navigate('blackbox')}>
          {tx('Ver Caja Negra', 'Open black box')} →
        </button>
      )}
    </>
  )
}
