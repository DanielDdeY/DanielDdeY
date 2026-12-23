import { useState, useRef, useLayoutEffect } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useMonitor } from '../monitor'
import type { ProcessRow } from '../model'

function Confirm({
  row,
  cancel,
  approve,
}: {
  row: ProcessRow
  cancel: () => void
  approve: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { tx } = useMonitor()
  useLayoutEffect(() => {
    const d = dialog.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      className="mc-dialog"
      aria-labelledby="mc-confirm"
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        cancel()
      }}
    >
      <div className="mc-stack">
        <h4 id="mc-confirm">{tx('Confirmar finalización', 'Confirm termination')}</h4>
        <b>
          {tx('¿Finalizar el proceso ', 'End process ')}“{row.name}” (PID {row.pid})?
        </b>
        <p>
          {tx(
            'En MACE esta acción no se puede deshacer. Aquí solo se quita la fila de la maqueta.',
            'In MACE this action cannot be undone. Here it only removes a row from the demo.',
          )}
        </p>
        <div className="mc-row">
          <button className="mc-btn" onClick={cancel}>
            {tx('Cancelar', 'Cancel')}
          </button>
          <button className="mc-btn mc-danger" onClick={approve}>
            {tx('Confirmar', 'Confirm')}
          </button>
        </div>
      </div>
    </dialog>
  )
}
export default function Processes() {
  const { tx, rows, isLinux, setClosed, mb, tick, architecture, showFlow, pause } = useMonitor()
  const [filter, setFilter] = useState('')
  const [pending, setPending] = useState<ProcessRow>()
  const [message, setMessage] = useState('')
  const search = useRef<HTMLInputElement>(null)
  const sorted = [...rows].sort((a, b) => b.mb - a.mb)
  const filtered = rows.filter((r) =>
    (r.pid + ' ' + r.name.toLowerCase()).includes(filter.toLowerCase().trim()),
  )
  function remove(row: ProcessRow) {
    if (isLinux) return
    setClosed((prev) => [{ row, time: tick }, ...prev])
    setPending(undefined)
    setMessage(row.name)
    search.current?.focus({ preventScroll: true })
    if (architecture) showFlow('terminate')
  }
  return (
    <>
      <p>
        {isLinux
          ? tx(
              'Solo consulta en Linux. Puedes buscar por nombre o PID.',
              'Read-only on Linux. Search by name or PID.',
            )
          : tx(
              'Búsqueda, memoria y finalización manual con confirmación.',
              'Search, memory and manual termination with confirmation.',
            )}
      </p>
      <div className="mc-grid two">
        <div className="mc-panel mc-stack">
          <b>{tx('Mayor uso de memoria', 'Highest memory usage')}</b>
          {sorted.slice(0, 3).map((row) => (
            <div className="mc-bar" key={row.pid}>
              <span>{row.name}</span>
              <i style={{ width: (row.mb / sorted[0].mb) * 100 + '%' }} />
              <span>{row.mb} MiB</span>
            </div>
          ))}
        </div>
        <MetricSummary count={rows.length} total={mb} />
      </div>
      <input
        ref={search}
        type="search"
        placeholder={tx('Buscar por nombre o PID…', 'Search by name or PID…')}
        aria-label={tx('Buscar procesos', 'Search processes')}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <Anchor name="end" className="mc-table">
        <table>
          <thead>
            <tr>
              <th>PID</th>
              <th>{tx('Proceso', 'Process')}</th>
              <th className="mc-path">{tx('Ruta del ejecutable', 'Executable path')}</th>
              <th>{isLinux ? 'RSS' : 'Working Set'}</th>
              {!isLinux && (
                <>
                  <th>{tx('Ventana', 'Window')}</th>
                  <th>{tx('Acción', 'Action')}</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.pid}>
                <td>{r.pid}</td>
                <td>{r.name}</td>
                <td className="mc-path">
                  {(r.path + r.name).replaceAll('/', isLinux ? '/' : '\\')}
                </td>
                <td>{r.mb} MiB</td>
                {!isLinux && (
                  <>
                    <td className={r.hung ? 'mc-warn' : 'mc-ok'}>
                      {r.hung ? tx('No responde', 'Not responding') : tx('Responde', 'Responding')}
                    </td>
                    <td>
                      <button
                        className="mc-btn mc-danger"
                        aria-label={tx('Finalizar proceso ', 'End process ') + r.name}
                        onClick={() => {
                          pause()
                          setPending(r)
                        }}
                      >
                        {tx('Finalizar', 'End process')}
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="mc-panel">{tx('Sin procesos para mostrar', 'No matching processes')}</div>
        )}
      </Anchor>
      {message && (
        <div role="status" className="mc-ok">
          {message} · {tx('Finalización simulada', 'Simulated termination')}
        </div>
      )}
      {pending && (
        <Confirm
          row={pending}
          cancel={() => setPending(undefined)}
          approve={() => remove(pending)}
        />
      )}
    </>
  )
}
function MetricSummary({ count, total }: { count: number; total: number }) {
  const { tx, isLinux } = useMonitor()
  return (
    <div className="mc-panel mc-stack">
      <b>{tx('Resumen de procesos listados', 'Listed processes')}</b>
      <strong className="mc-large">
        {count} · {total} MiB
      </strong>
      <small>
        {tx('Suma de memoria de la lista', 'Memory of listed processes')} (
        {isLinux ? 'RSS' : 'Working Set'})
      </small>
    </div>
  )
}
