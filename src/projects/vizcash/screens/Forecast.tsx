import { useState } from 'react'
import { WandSparkles } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useViewer } from '../../../features/projects/viewer'
import { Banner } from '../Banner'
import { money, useDemo } from '../wallet'
export default function Forecast() {
  const { tr, months, setMonths, adjustment, adjust, balance, monthly } = useDemo()
  const { architecture, showFlow } = useViewer()
  const today = new Date()
  const date = (offset: number) => new Date(today.getFullYear(), today.getMonth() + offset, 1)
  const [year, setYear] = useState(date(months).getFullYear())
  const [month, setMonth] = useState(date(months).getMonth())
  const names = new Intl.DateTimeFormat(tr('es-PE', 'en-US'), { month: 'long' })
  const period = (n: number) => names.format(date(n)) + ' ' + date(n).getFullYear()
  const net = monthly + adjustment
  const amount = (n: number) => balance + net * n
  const duration = months === 1 ? tr('1 mes', '1 month') : months + tr(' meses', ' months')
  const change = net * months
  const timeline = Array.from(
    { length: Math.min(months, 6) },
    (_, i) => months - Math.min(months, 6) + i + 1,
  )
  const max = Math.max(...timeline.map((n) => Math.abs(amount(n))), 1)
  return (
    <>
      <Banner />
      <div>
        <h4>{tr('Proyecciones financieras', 'Financial projections')}</h4>
        {tr(
          'Elige un mes y un año, y pulsa Calcular para estimar tu saldo al cierre de ese mes.',
          'Choose a month and year, then select Calculate to estimate your balance at the end of that month.',
        )}
      </div>
      <details className="vc-method vc-panel">
        <summary>
          {tr('¿Cómo calcula Vizcash las proyecciones?', 'How does Vizcash calculate projections?')}
        </summary>
        <div>
          {tr(
            'La aplicación original parte del saldo de hoy. Para cada cierre de mes, suma los ingresos previstos, resta los gastos y los pagos de deudas e incorpora las ganancias o pérdidas de las inversiones.',
            'The original app starts with today’s balance. At each month-end it adds projected income, subtracts expenses and debt payments, and includes investment gains or losses.',
          )}
          <dl>
            <dt>{tr('Ingresos y gastos', 'Income and expenses')}</dt>
            <dd>
              {tr(
                'Los movimientos mensuales y recurrentes se repiten cada mes. Los anuales cuentan cada vez que llega su fecha y los únicos solo si ocurren dentro del periodo futuro. Un movimiento probable de S/ 200 aporta S/ 100 al cálculo una sola vez.',
                'Monthly and recurring transactions repeat every month. Annual entries count each time their date comes around, and one-time entries only count within the future period. A probable S/ 200 transaction counts once at S/ 100.',
              )}
            </dd>
            <dt>{tr('Préstamos y tarjetas', 'Loans and credit cards')}</dt>
            <dd>
              {tr(
                'Vizcash descuenta las cuotas pendientes que vencen hasta el mes elegido. Si no encuentra ninguna, estima los pagos según las cuotas restantes. Para tarjetas usa el pago mínimo o, si falta, el monto facturado o la deuda total. Nunca descuenta más que la deuda de la tarjeta.',
                'Vizcash deducts unpaid installments due by the selected month. If none are found, it estimates payments from the remaining installments. Cards use the minimum payment, then the billed amount or outstanding balance as fallbacks. Deductions cannot exceed the card debt.',
              )}
            </dd>
            <dt>{tr('Inversiones', 'Investments')}</dt>
            <dd>
              {tr(
                'El último rendimiento registrado de cada activo se aplica como tasa mensual compuesta. Solo se suma la diferencia respecto al valor actual. Por ejemplo, S/ 1,000 al 1 % mensual durante dos meses aportarían S/ 20.10 de ganancia.',
                'The latest recorded return for each asset compounds monthly. Only the change from its current value counts. For instance, S/ 1,000 at 1% a month for two months would add S/ 20.10 in gains.',
              )}
            </dd>
            <dt>{tr('Metas y precisión estimada', 'Goals and estimated accuracy')}</dt>
            <dd>
              {tr(
                'Para cada meta, Vizcash busca el primer mes en que lo ahorrado más el crecimiento positivo del saldo alcanza el objetivo. La «precisión» es un indicador interno del 45 % al 99 %. Baja con el plazo, el peso de los movimientos probables y la magnitud de los rendimientos. No expresa una probabilidad de acierto medida.',
                'For each goal, Vizcash finds the first month when existing savings plus positive balance growth reach the target. “Accuracy” is an internal score from 45% to 99%. Longer periods, a larger share of probable transactions and larger absolute returns lower the score. It is not a measured probability of success.',
              )}
            </dd>
          </dl>
          <a
            href="https://github.com/DanielDdeY/Vizcash/blob/mango-salado/src/modules/proyecciones/domain/services/proyeccionPredictivaService.ts"
            target="_blank"
            rel="noreferrer"
          >
            {tr('Ver el cálculo en TypeScript', 'View the calculation in TypeScript')} ↗
          </a>
        </div>
      </details>
      <Anchor name="filter" className="vc-panel">
        <h4>{tr('Filtro de proyección', 'Projection filter')}</h4>
        <div className="vc-filter">
          <label>
            {tr('Mes', 'Month')}
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
              {Array.from({ length: 12 }, (_, m) => (
                <option
                  key={m}
                  value={m}
                  disabled={year === today.getFullYear() && m <= today.getMonth()}
                >
                  {names.format(new Date(year, m, 1))}
                </option>
              ))}
            </select>
          </label>
          <label>
            {tr('Año', 'Year')}
            <select
              value={year}
              onChange={(e) => {
                const next = Number(e.target.value)
                setYear(next)
                if (next === today.getFullYear() && month <= today.getMonth())
                  setMonth(today.getMonth() + 1)
              }}
            >
              {Array.from({ length: 16 }, (_, i) => today.getFullYear() + i)
                .filter((y) => date(1).getFullYear() <= y)
                .map((y) => (
                  <option key={y}>{y}</option>
                ))}
            </select>
          </label>
          <button
            className="vc-action"
            onClick={() => {
              setMonths((year - today.getFullYear()) * 12 + month - today.getMonth())
              if (architecture) showFlow('forecast')
            }}
          >
            <WandSparkles size={15} />
            {tr('Calcular', 'Calculate')}
          </button>
        </div>
      </Anchor>
      <div className="vc-scenario">
        <label>
          {tr('Ajuste mensual de la maqueta', 'Demo monthly adjustment')} · {money(adjustment)}
          <input
            type="range"
            min="-1000"
            max="1000"
            step="50"
            value={adjustment}
            onChange={(e) => adjust(Number(e.target.value))}
          />
        </label>
        {tr(
          'La maqueta usa un ahorro mensual constante. Mueve el control para simular más ahorro o más gasto cada mes. Las deudas e inversiones del ejemplo quedan fuera del cálculo.',
          'The demo assumes constant monthly savings. Move the slider to simulate saving or spending more each month. Sample debts and investments are excluded.',
        )}
      </div>
      <Anchor className="vc-result" name="estimate">
        <div>
          <span>{tr('Resultado predictivo', 'Projected result')}</span>
          <h4>
            {tr('Para ', 'By ')}
            {period(months)}
            {tr(' podrías tener', ' you could have')}
          </h4>
          <output>{money(amount(months))}</output>
          <div className={change < 0 ? 'vc-loss' : ''}>
            {change > 0 ? '+ ' : ''}
            {money(change)} {tr('frente a tu saldo actual', 'compared with your current balance')}
          </div>
        </div>
        <dl className="vc-math">
          <div>
            <dt>{tr('Saldo actual', 'Current balance')}</dt>
            <dd>{money(balance)}</dd>
          </div>
          <div>
            <dt>{tr('Ahorro mensual base', 'Base monthly savings')}</dt>
            <dd>{money(monthly)}</dd>
          </div>
          <div>
            <dt>{tr('Ajuste mensual', 'Monthly adjustment')}</dt>
            <dd>
              {adjustment > 0 ? '+ ' : ''}
              {money(adjustment)}
            </dd>
          </div>
          <div>
            <dt>
              {money(net)} × {duration}
            </dt>
            <dd>{money(change)}</dd>
          </div>
        </dl>
      </Anchor>
      <Anchor name="timeline" className="vc-panel">
        <h4>{tr('Últimos meses de la proyección', 'Last months of the projection')}</h4>
        {tr(
          'Cada barra muestra el saldo al cierre del mes, incluido el dinero que ya tenías. El rojo indica un saldo negativo.',
          'Each bar shows the month-end balance, including your starting funds. Red indicates a negative balance.',
        )}
        {timeline.map((i) => (
          <div key={i} className="vc-month">
            <div className="vc-row">
              {period(i)}
              <b>{money(amount(i))}</b>
            </div>
            <div className="vc-meter">
              <div
                className={amount(i) < 0 ? 'negative' : ''}
                style={{ width: (100 * Math.abs(amount(i))) / max + '%' }}
              />
            </div>
          </div>
        ))}
      </Anchor>
    </>
  )
}
