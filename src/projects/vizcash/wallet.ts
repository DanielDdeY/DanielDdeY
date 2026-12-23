import { createContext, useContext } from 'react'
import { usePreferences } from '../../hooks/preferences'
export const banks = [
  { name: 'BCP', end: '4821', balance: 1850, limit: 5000, used: 1260, day: 12 },
  { name: 'BBVA', end: '6134', balance: 1450, limit: 3600, used: 1620, day: 18 },
  { name: 'Visa', end: '9270', balance: 900, limit: 2400, used: 480, day: 25 },
]
export const examples = [
  { name: 'ALFA', capital: 1200, value: 1332 },
  { name: 'NOVA', capital: 800, value: 848 },
]
export const money = (n: number) =>
  'S/ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export type Movement = {
  amount: number
  detail: string
  date: string
  monthly: boolean
  source: number
  account: string
}
type Wallet = {
  balance: number
  income: number
  spent: number
  monthly: number
  entries: Movement[]
  assets: typeof examples
  card: number
  months: number
  adjustment: number
  add: (m: Movement) => void
  setCard: (n: number) => void
  setMonths: (n: number) => void
  adjust: (n: number) => void
  invest: (asset: (typeof examples)[number]) => void
}
export const WalletContext = createContext<Wallet | null>(null)
export function useDemo() {
  const { lang } = usePreferences()
  const wallet = useContext(WalletContext)
  if (!wallet) throw new Error('Missing demo shell')
  return { ...wallet, es: lang === 'es', tr: (es: string, en: string) => (lang === 'es' ? es : en) }
}
