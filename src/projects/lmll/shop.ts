import { createContext, useContext, useState } from 'react'
import { usePreferences } from '../../hooks/preferences'
import { useViewer } from '../../features/projects/viewer'
import { defaults, labels, products, type Filters, type Product } from './catalog'
import { example, variant, keyOf, type Item, type Order } from './order'

export function useStoreState() {
  const { lang, theme } = usePreferences()
  const es = lang === 'es'
  const { navigate, screen, architecture, showFlow, highlight } = useViewer()
  const [filters, setFilters] = useState(defaults)
  const [favorites, setFavorites] = useState<string[]>([])
  const [selection, select] = useState(variant(products[0]))
  const [bag, setBag] = useState<Item[]>([])
  const [coupon, setCoupon] = useState(false)
  const [district, setDistrict] = useState('Miraflores')
  const [orders, setOrders] = useState<Order[]>([example])
  const [claims, setClaims] = useState(0)
  const [stage, setStage] = useState(0)
  const [admin, setAdmin] = useState(false)
  const order = orders[0]
  function filter(patch: Partial<Filters>) {
    setFilters((prev) => ({ ...prev, ...patch }))
  }
  function browse(patch: Partial<Filters> = {}) {
    setFilters({ ...defaults, ...patch })
    navigate('catalog')
  }
  function view(p: Product) {
    select(variant(p, filters.size, filters.color))
    navigate('product')
  }
  function like(slug: string) {
    setFavorites((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }
  function add() {
    const existing = bag.find((i) => keyOf(i) === keyOf(selection))
    setBag(
      existing
        ? bag.map((i) => (i === existing ? { ...i, quantity: i.quantity + selection.quantity } : i))
        : [...bag, selection],
    )
    navigate('bag')
  }
  function pay(method: string, invoice: boolean) {
    const checkout = bag.length ? { items: bag, district, coupon } : example
    setOrders([{ ...checkout, method, invoice, number: order.number + 1 }, ...orders])
    setStage(0)
    setBag([])
    setCoupon(false)
    navigate('receipt')
    if (architecture) showFlow('checkout')
  }
  return {
    es,
    lang,
    theme,
    translate: (s: string) => (es ? s : (labels[s] ?? s)),
    screen,
    navigate,
    architecture,
    showFlow,
    highlight,
    filter,
    filters,
    browse,
    view,
    like,
    favorites,
    selection,
    select,
    bag,
    setBag,
    add,
    coupon,
    setCoupon,
    district,
    setDistrict,
    order,
    orders,
    pay,
    claims,
    setClaims,
    stage,
    setStage,
    admin,
    setAdmin,
  }
}
export const ShopContext = createContext<ReturnType<typeof useStoreState> | null>(null)
export function useShop() {
  const shop = useContext(ShopContext)
  if (!shop) throw new Error('Missing LMLL shell')
  return shop
}
