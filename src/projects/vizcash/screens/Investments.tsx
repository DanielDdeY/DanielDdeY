import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { Banner } from '../Banner'
import { money, useDemo } from '../wallet'
export default function Investments() {
  const { tr, assets, invest } = useDemo()
  const [open, toggle] = useState(false)
  const capital = assets.reduce((sum, a) => sum + a.capital, 0)
  const value = assets.reduce((sum, a) => sum + a.value, 0)
  const rates = assets.map((a) => ((a.value - a.capital) * 100) / a.capital)
  const avg = rates.reduce((s, r) => s + r, 0) / rates.length
  const risk = avg < 10 ? tr('BAJO', 'LOW') : avg <= 25 ? tr('MEDIO', 'MEDIUM') : tr('ALTO', 'HIGH')
  return (
    <>
      <Banner />
      <div className="vc-row">
        <h4>{tr('Inversiones', 'Investments')}</h4>
        <button className="vc-action" onClick={() => toggle(!open)}>
          {open ? (
            tr('Cancelar', 'Cancel')
          ) : (
            <>
              <Plus size={16} />
              {tr('Añadir activo', 'Add asset')}
            </>
          )}
        </button>
      </div>
      {open && (
        <form
          className="vc-panel vc-grid vc-fields"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            invest({
              name: String(data.get('symbol')),
              capital: Number(data.get('capital')),
              value: Number(data.get('value')),
            })
            toggle(false)
          }}
        >
          <label>
            {tr('Símbolo', 'Symbol')}
            <input name="symbol" required maxLength={12} defaultValue="SOL" />
          </label>
          <label>
            {tr('Capital invertido', 'Invested capital')}
            <input
              type="number"
              name="capital"
              min="0.01"
              max="999999"
              required
              step="0.01"
              defaultValue="500"
            />
          </label>
          <label>
            {tr('Valor actual', 'Current value')}
            <input
              type="number"
              min="0"
              max="999999"
              name="value"
              required
              step="0.01"
              defaultValue="550"
            />
          </label>
          <button className="vc-action">{tr('Guardar activo', 'Save asset')}</button>
        </form>
      )}
      <Anchor name="risk" className="vc-panel vc-grid vc-fields">
        <div>
          <small>{tr('Resumen de portafolio', 'Portfolio summary')}</small>
          <h4>{tr('Perfil de riesgo del usuario', 'User risk profile')}</h4>
          <em>
            {tr('Riesgo', 'Risk')} {risk}
          </em>
          <div>
            {tr('Rendimiento promedio', 'Average return')} · {avg.toFixed(2)}%
          </div>
        </div>
        <div>
          <div className="vc-row">
            {tr('Capital invertido', 'Invested capital')}
            <b>{money(capital)}</b>
          </div>
          <div className="vc-row">
            {tr('Valor actual estático', 'Static current value')}
            <b>{money(value)}</b>
          </div>
          <div className="vc-row">
            {tr('Ganancia neta', 'Net gain')}
            <b className={value >= capital ? 'vc-positive' : 'vc-negative'}>
              {money(value - capital)}
            </b>
          </div>
        </div>
      </Anchor>
      <Anchor name="assets" className="vc-grid vc-fields">
        {assets.map((a, i) => (
          <div className="vc-panel" key={i}>
            <small>{tr('Activo de inversión', 'Investment asset')}</small>
            <div className="vc-row">
              <h4>{a.name}</h4>
              <em className={rates[i] < 0 ? 'vc-negative' : ''}>{rates[i].toFixed(2)}%</em>
            </div>
            <div className="vc-row">
              {tr('Capital invertido', 'Invested capital')}
              <b>{money(a.capital)}</b>
            </div>
            <div className="vc-row">
              {tr('Valor actual estático', 'Static current value')}
              <b>{money(a.value)}</b>
            </div>
          </div>
        ))}
      </Anchor>
    </>
  )
}
