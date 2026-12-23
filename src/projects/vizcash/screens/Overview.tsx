import { ArrowDownLeft, ArrowUpRight, PiggyBank } from 'lucide-react'
import { useViewer } from '../../../features/projects/viewer'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useDemo, banks, money } from '../wallet'
export default function Overview() {
  const { navigate } = useViewer()
  const { income, balance, spent, monthly, tr, setCard, setMonths, adjust } = useDemo()
  return (
    <>
      <div className="vc-grid vc-four">
        <Anchor name="balance" className="vc-panel vc-balance">
          <small>{tr('Saldo Total', 'Total balance')}</small>
          <strong>{money(balance)}</strong>
          <em>↑ +2.4% {tr('vs mes anterior', 'vs last month')}</em>
          <svg viewBox="0 0 160 40" aria-hidden="true">
            <defs>
              <linearGradient id="vc-line" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".35" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              fill="url(#vc-line)"
              d="M0 25Q18 39 31 28T58 18T87 16T114 12T140 10L160 2V40H0Z"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              d="M0 25Q18 39 31 28T58 18T87 16T114 12T140 10L160 2"
            />
          </svg>
        </Anchor>
        {banks.map((bank, i) => (
          <button
            className={'vc-bank vc-' + bank.name}
            key={bank.end}
            onClick={() => {
              setCard(i)
              navigate('credit')
            }}
          >
            <span>
              <b>{bank.name}</b> <code>**** {bank.end}</code>
            </span>
            <span>
              {tr('Saldo disponible', 'Available balance')}
              <strong>{money(bank.balance)}</strong>
            </span>
          </button>
        ))}
      </div>
      <Anchor name="summary" className="vc-panel">
        <h4>{tr('Resumen Financiero del Mes', 'Monthly Financial Summary')}</h4>
        <div className="vc-summary">
          {[
            { icon: ArrowDownLeft, label: tr('Ingresos Totales', 'Total income'), amount: income },
            { icon: ArrowUpRight, label: tr('Gastos Totales', 'Total expenses'), amount: spent },
            { icon: PiggyBank, label: tr('Ahorro Neto', 'Net savings'), amount: income - spent },
          ].map(({ icon: Icon, label, amount }) => (
            <div key={label}>
              <Icon size={38} />
              <small>{label}</small>
              <strong>{money(amount)}</strong>
            </div>
          ))}
        </div>
      </Anchor>
      <Anchor name="horizons">
        <h4>{tr('Proyección Financiera', 'Financial Projection')}</h4>
        <div className="vc-grid vc-four">
          {[1, 3, 6, 12].map((n) => (
            <button
              className="vc-panel"
              key={n}
              onClick={() => {
                setMonths(n)
                adjust(0)
                navigate('forecast')
              }}
            >
              <small>
                {n === 12
                  ? tr('En 1 año', 'In 1 year')
                  : tr(
                      'En ' + n + (n === 1 ? ' mes' : ' meses'),
                      'In ' + n + (n === 1 ? ' month' : ' months'),
                    )}
              </small>
              <strong>{money(balance + n * monthly)}</strong>
              <em>+ {((100 * n * monthly) / balance).toFixed(1)}%</em>
            </button>
          ))}
        </div>
      </Anchor>
    </>
  )
}
