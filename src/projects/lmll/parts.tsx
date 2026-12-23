import { Heart, Minus, Plus } from 'lucide-react'
import { assetRoot, type Product } from './catalog'
import { useShop } from './shop'
import { keyOf, quote, unit, money, type Item } from './order'
export function Title({ text }: { text: string }) {
  const { es, browse } = useShop()
  return (
    <>
      <div className="lm-crumb">
        <button onClick={() => browse()}>{es ? 'Inicio' : 'Home'}</button> / {text}
      </div>
      <h3>{text}</h3>
    </>
  )
}
export function Photo({ product: p }: { product: Product }) {
  const { lang } = useShop()
  return (
    <img loading="lazy" className="lm-photo" src={assetRoot + p.slug + '.jpg'} alt={p.name[lang]} />
  )
}
export function Like({ product: p }: { product: Product }) {
  const { favorites, es, lang, like } = useShop()
  return (
    <button
      className="lm-like"
      aria-label={(es ? 'Favorito · ' : 'Favorite · ') + p.name[lang]}
      aria-pressed={favorites.includes(p.slug)}
      onClick={() => like(p.slug)}
    >
      <Heart size={17} />
    </button>
  )
}
export function Quantity({
  value,
  change,
  max = 9,
}: {
  value: number
  change: (value: number) => void
  max?: number
}) {
  const { es } = useShop()
  return (
    <div className="lm-qty">
      <button
        disabled={value <= 1}
        aria-label={es ? 'Restar unidad' : 'Decrease quantity'}
        onClick={() => change(value - 1)}
      >
        <Minus size={14} />
      </button>
      {value}
      <button
        disabled={value >= max}
        aria-label={es ? 'Sumar unidad' : 'Increase quantity'}
        onClick={() => change(value + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  )
}
export function Items({ items, editable = false }: { items: Item[]; editable?: boolean }) {
  const { lang, es, translate, setBag, setCoupon, view } = useShop()
  return (
    <>
      {items.map((i) => (
        <div key={keyOf(i)} className="lm-line">
          <Photo product={i.product} />
          <div>
            <button onClick={() => view(i.product)}>{i.product.name[lang]}</button>
            <small>
              {translate(i.color)} · {es ? 'Talla' : 'Size'} {translate(i.size)} · {i.quantity} ×{' '}
              {money(unit(i))}
            </small>
            {editable && (
              <div className="lm-row">
                <Quantity
                  value={i.quantity}
                  max={Math.max(9, i.quantity)}
                  change={(quantity) =>
                    setBag(items.map((other) => (other === i ? { ...i, quantity } : other)))
                  }
                />
                <button
                  className="lm-link"
                  onClick={() => {
                    setBag(items.filter((other) => i !== other))
                    if (items.length === 1) setCoupon(false)
                  }}
                >
                  {es ? 'Quitar' : 'Remove'}
                </button>
              </div>
            )}
          </div>
          <strong>{money(i.quantity * unit(i))}</strong>
        </div>
      ))}
    </>
  )
}
export function Totals({
  items,
  coupon,
  district,
}: {
  items: Item[]
  coupon: boolean
  district: string
}) {
  const { es } = useShop()
  const { subtotal, discount, shipping, total, taxable, tax } = quote(items, coupon, district)
  return (
    <div className="lm-totals">
      <div>
        <span>{es ? 'Productos' : 'Items'}</span>
        {money(subtotal)}
      </div>
      {discount > 0 && (
        <div className="lm-success">
          LMLL10 <span>−{money(discount)}</span>
        </div>
      )}
      <div>
        <span>
          {es ? 'Envío' : 'Shipping'} · {district}
        </span>
        {shipping ? money(shipping) : es ? 'Gratis' : 'Free'}
      </div>
      <div>
        <strong>Total</strong>
        <strong>{money(total)}</strong>
      </div>
      <small>
        {es ? 'Op. gravada' : 'Taxable amount'} {money(taxable)} ·{' '}
        {es ? 'IGV incluido' : 'VAT included'} (18 %) {money(tax)}
      </small>
    </div>
  )
}
export function Progress({ stage }: { stage: number }) {
  const { es } = useShop()
  return (
    <ol className="lm-progress">
      {(es
        ? ['Pago confirmado', 'En camino', 'Entregado']
        : ['Payment confirmed', 'On the way', 'Delivered']
      ).map((name, i) => (
        <li key={name} data-done={stage >= i} aria-current={stage === i ? 'step' : undefined}>
          {name}
        </li>
      ))}
    </ol>
  )
}
