import { Anchor } from '../../../features/projects/HotspotLayer'
import { exampleItems, example, quote, money } from '../order'
import { Items, Title, Totals } from '../parts'
import { useShop } from '../shop'
export default function Bag() {
  const {
    es,
    bag,
    coupon: savedCoupon,
    setBag,
    setCoupon,
    district: savedDistrict,
    setDistrict,
    navigate,
    highlight,
  } = useShop()
  const preview = highlight === 'quote' && !bag.length
  const items = preview ? exampleItems : bag
  const coupon = preview ? example.coupon : savedCoupon
  const district = preview ? example.district : savedDistrict
  function loadPreview() {
    if (!preview) return
    setBag(items)
    setCoupon(coupon)
    setDistrict(district)
  }
  const { subtotal, discount } = quote(items, coupon, district)
  return (
    <>
      <Title text={es ? 'Tu bolsa' : 'Your bag'} />
      <div className="lm-columns">
        <div className="lm-stack">
          {items.length ? (
            <>
              {preview && <small>{es ? 'Bolsa de ejemplo' : 'Sample bag'}</small>}
              <Items editable={!preview} items={items} />
            </>
          ) : (
            <div className="lm-box lm-stack">
              <strong>{es ? 'Tu bolsa está vacía' : 'Your bag is empty'}</strong>
              <button className="lm-btn" onClick={() => setBag(exampleItems)}>
                {es ? 'Cargar bolsa de ejemplo' : 'Load sample bag'}
              </button>
            </div>
          )}
          <button className="lm-link" onClick={() => navigate('catalog')}>
            ← {es ? 'Seguir comprando' : 'Continue shopping'}
          </button>
        </div>
        <Anchor name="quote" className="lm-box lm-tint lm-stack">
          <h4>{es ? 'Resumen del pedido' : 'Order summary'}</h4>
          {items.length > 0 && (
            <>
              <small>
                {subtotal - discount >= 29900
                  ? es
                    ? '¡Tienes envío gratis!'
                    : 'Shipping is free!'
                  : (es ? 'Para envío gratis faltan ' : 'Spend this much more for free shipping ') +
                    money(29900 - subtotal + discount)}
              </small>
              <button
                className="lm-btn outline-btn"
                aria-pressed={coupon}
                onClick={() => {
                  loadPreview()
                  setCoupon(!coupon)
                }}
              >
                {coupon ? (es ? 'Quitar' : 'Remove') : es ? 'Aplicar' : 'Apply'} LMLL10 (−10 %)
              </button>
              <label className="lm-stack">
                {es ? 'Estimar envío' : 'Estimate shipping'}
                <select
                  value={district}
                  onChange={(e) => {
                    loadPreview()
                    setDistrict(e.target.value)
                  }}
                >
                  {['Miraflores', 'Callao', 'Cusco'].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <Totals items={items} coupon={coupon} district={district} />
            </>
          )}
          {!items.length && (
            <p>
              {es
                ? 'Elige una prenda o carga el ejemplo para calcular el envío y aplicar un cupón.'
                : 'Pick a product or load the sample to estimate shipping and apply a coupon.'}
            </p>
          )}
          <button
            className="lm-btn"
            disabled={!items.length}
            onClick={() => {
              loadPreview()
              navigate('checkout')
            }}
          >
            {es ? 'Finalizar compra' : 'Checkout'}
          </button>
        </Anchor>
      </div>
    </>
  )
}
