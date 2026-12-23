import { useState } from 'react'
import { WalletMinimal } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useViewer } from '../../../features/projects/viewer'
import { Banner } from '../Banner'
import { useDemo, money, banks } from '../wallet'

export default function Income() {
  const { tr, add, entries } = useDemo()
  const { architecture, showFlow, navigate } = useViewer()
  const [list, toggle] = useState(false)
  const [account, setAccount] = useState('cash')
  const [saved, setSaved] = useState(false)
  const sources = [
    tr('Sueldo / Planilla', 'Salary'),
    tr('Trabajo Freelance / Consultoría', 'Freelance / Consulting'),
    tr('Inversiones / Rendimiento', 'Investment returns'),
    tr('Venta de Productos / Servicios', 'Sales'),
    tr('Premios / Sorteos', 'Prizes'),
    tr('Otros', 'Other'),
  ]
  return (
    <>
      <Banner list={list} toggle={toggle} />
      {list ? (
        <div className="vc-panel">
          <h4>{tr('Ingresos', 'Income')}</h4>
          {entries.map((m, i) => (
            <div key={i} className="vc-row">
              <div>
                {m.detail}
                <br />
                {sources[m.source]} · {m.date} ·{' '}
                {m.account === 'cash' ? tr('Efectivo', 'Cash') : m.account}
              </div>
              <b>{money(m.amount)}</b>
            </div>
          ))}
          <div className="vc-row">
            {sources[0]}
            <b>{money(3600)}</b>
          </div>
        </div>
      ) : (
        <form
          className="vc-panel"
          onChange={() => setSaved(false)}
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const get = (k: string) => String(data.get(k))
            add({
              amount: Number(get('amount')),
              date: get('date'),
              detail: get('detail'),
              monthly: get('frequency') === 'monthly',
              source: Number(get('source')),
              account: account === 'cash' ? 'cash' : get('bank'),
            })
            setSaved(true)
            e.currentTarget.reset()
            setAccount('cash')
            if (architecture) showFlow('save-income')
          }}
        >
          <h4>{tr('Registrar Nuevo Ingreso', 'Register New Income')}</h4>
          <div className="vc-grid vc-fields">
            <Anchor name="amount">
              <label>
                {tr('Monto', 'Amount')} (S/.)
                <input
                  required
                  name="amount"
                  type="number"
                  min="0.01"
                  max="999999.99"
                  step="0.01"
                  defaultValue="250"
                />
              </label>
            </Anchor>
            <label>
              {tr('Fecha de Recepción', 'Date received')}
              <input
                type="date"
                name="date"
                required
                defaultValue={new Date().toISOString().slice(0, 10)}
              />
            </label>
            <label>
              {tr('Fuente del Ingreso', 'Source of income')}
              <select name="source" defaultValue="1">
                {sources.map((s, i) => (
                  <option value={i} key={i}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {tr('Origen del ingreso', 'Payment method')}
              <select value={account} onChange={(e) => setAccount(e.target.value)}>
                <option value="cash">{tr('Efectivo', 'Cash')}</option>
                <option value="bank">
                  {tr('Tarjeta / Cuenta vinculada', 'Card / linked account')}
                </option>
              </select>
            </label>
            {account === 'bank' && (
              <label>
                {tr('Tarjeta / Cuenta de destino', 'Destination account')}
                <select name="bank" required defaultValue="">
                  <option value="">{tr('Selecciona una cuenta', 'Select an account')}</option>
                  {banks.map((b) => (
                    <option key={b.end}>
                      {b.name} **** {b.end}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              {tr('Descripción / Detalle', 'Description / Details')}
              <input
                name="detail"
                required
                minLength={3}
                maxLength={100}
                defaultValue={tr('Diseño web', 'Web design')}
              />
            </label>
            <label>
              {tr('Reincidencia del ingreso', 'Recurrence')}
              <select name="frequency">
                <option value="once">{tr('Único', 'Once')}</option>
                <option value="monthly">{tr('Mensual', 'Monthly')}</option>
              </select>
            </label>
          </div>
          <Anchor name="save">
            <button type="submit" className="vc-action">
              <WalletMinimal size={16} />
              {tr('Guardar Ingreso', 'Save income')}
            </button>
          </Anchor>
          {saved && (
            <div role="status" className="vc-saved">
              {tr('Ingreso registrado en la maqueta.', 'Income added to the demo.')}{' '}
              <button type="button" onClick={() => navigate('overview')}>
                {tr('Ver resumen', 'View overview')} →
              </button>
            </div>
          )}
        </form>
      )}
    </>
  )
}
