import { useState, type PropsWithChildren } from 'react'
import {
  LayoutDashboard,
  WalletMinimal,
  CreditCard,
  TrendingUp,
  CalendarDays,
  Bell,
  UserRound,
  TrendingDown,
  WalletCards,
  Menu,
  X,
} from 'lucide-react'
import { useViewer } from '../../features/projects/viewer'
import { usePreferences } from '../../hooks/preferences'
import { WalletContext, examples, type Movement } from './wallet'
import './vizcash.css'
export default function Shell({ children }: PropsWithChildren) {
  const { screen, navigate } = useViewer()
  const es = usePreferences().lang === 'es'
  const [open, setOpen] = useState(false)
  const [card, setCard] = useState(0)
  const [months, setMonths] = useState(6)
  const [adjustment, adjust] = useState(0)
  const [entries, setEntries] = useState<Movement[]>([])
  const [assets, setAssets] = useState(examples)
  const extra = entries.reduce((n, m) => n + m.amount, 0)
  const monthly = 600 + entries.reduce((n, m) => n + (m.monthly ? m.amount : 0), 0)
  const nav = [
    { id: 'overview', label: es ? 'Resumen' : 'Overview', icon: LayoutDashboard },
    { id: '', label: es ? 'Saldo' : 'Balance', icon: WalletMinimal },
    { id: 'credit', label: es ? 'Tarjetas' : 'Cards', icon: CreditCard },
    { id: '', label: es ? 'Gastos' : 'Expenses', icon: TrendingDown },
    { id: 'income', label: es ? 'Ingresos' : 'Income', icon: TrendingUp },
    { id: 'forecast', label: es ? 'Proyectadas' : 'Projections', icon: CalendarDays },
  ]
  const brand = (
    <span className="vc-brand">
      <WalletCards size={30} />
      Vizcash
    </span>
  )
  return (
    <WalletContext.Provider
      value={{
        card,
        setCard,
        months,
        setMonths,
        adjustment,
        adjust,
        entries,
        assets,
        income: 3600 + extra,
        spent: 3000,
        balance: 4200 + extra,
        monthly,
        add: (m) => setEntries((old) => [m, ...old]),
        invest: (a) => setAssets((old) => [...old, a]),
      }}
    >
      <div className="vc">
        <div className="vc-mobile">
          {brand}
          <button
            aria-expanded={open}
            aria-label={es ? 'Menú de Vizcash' : 'Vizcash menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div className={'vc-side ' + (open ? 'vc-open' : '')}>
          {brand}
          {nav.map(({ id, label, icon: Icon }) => (
            <button
              key={label}
              disabled={!id}
              title={!id ? (es ? 'Fuera de la maqueta' : 'Outside demo scope') : undefined}
              aria-pressed={screen.id === id || (id === 'forecast' && screen.id === 'investments')}
              onClick={() => {
                setOpen(false)
                navigate(id)
              }}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
          <small>© {new Date().getFullYear()} Vizcash.</small>
        </div>
        <div className="vc-main">
          <div className="vc-user">
            <Bell size={17} /> Alex Rivera <UserRound size={28} />
          </div>
          <div className="vc-body">{children}</div>
        </div>
      </div>
    </WalletContext.Provider>
  )
}
