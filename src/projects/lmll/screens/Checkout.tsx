import { useState } from 'react'
import { CreditCard, Smartphone } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { example, methods, quote, money } from '../order'
import { Items, Title, Totals } from '../parts'
import { useShop } from '../shop'
export default function Checkout() {
  const { es, bag, coupon, district, pay, navigate, architecture, showFlow } = useShop()
  const [invoice, setInvoice] = useState(false)
  const [method, setMethod] = useState(methods[0])
  const [rejected, reject] = useState(false)
  const summary = bag.length ? { items: bag, coupon, district } : example
  const total = quote(summary.items, summary.coupon, summary.district).total
  return (
    <>
      <Title text={es ? 'Finaliza tu compra' : 'Checkout'} />
      <div className="lm-columns">
        <div className="lm-stack">
          <div className="lm-box lm-stack">
            <h4>{es ? 'Entrega' : 'Delivery'}</h4>
            <div>
              Lucía Rivera · {summary.district}, Perú{' '}
              <small>({es ? 'datos de ejemplo' : 'sample details'})</small>
            </div>
            <h4>{es ? 'Comprobante' : 'Document'}</h4>
            <div className="lm-options">
              {[false, true].map((f) => (
                <button key={String(f)} aria-pressed={invoice === f} onClick={() => setInvoice(f)}>
                  {f ? (es ? 'Factura' : 'Invoice') : es ? 'Boleta' : 'Receipt'}
                </button>
              ))}
            </div>
          </div>
          <Anchor name="payment" className="lm-box lm-stack">
            <h4>{es ? 'Método de pago' : 'Payment method'}</h4>
            <div className="lm-notice">
              {es
                ? 'Pasarela simulada. Usa los datos de prueba. No se cobra dinero real.'
                : 'Simulated gateway. Only test data is used. No money is charged.'}
            </div>
            <div className="lm-options">
              {methods.map((m, i) => (
                <button
                  key={m}
                  aria-pressed={method === m}
                  onClick={() => {
                    setMethod(m)
                    reject(false)
                  }}
                >
                  {i ? <Smartphone size={16} /> : <CreditCard size={16} />}
                  {i ? m : es ? 'Tarjeta' : 'Card'}
                </button>
              ))}
            </div>
            <small>
              {method === methods[0]
                ? method
                : method + (es ? ' · Celular de prueba ••• 321' : ' · Test mobile ••• 321')}
            </small>
            {rejected && (
              <div role="alert" className="lm-error">
                {es
                  ? 'Pago rechazado. La bolsa sigue intacta. Puedes cambiar de método o volver a intentarlo.'
                  : 'Payment declined. Your bag is intact. Choose another method or try again.'}
              </div>
            )}
            <button className="lm-btn" onClick={() => pay(method, invoice)}>
              {es ? 'Simular pago' : 'Simulate payment'} · {money(total)}
            </button>
            <button
              className="lm-link"
              onClick={() => {
                reject(true)
                if (architecture) showFlow('rollback')
              }}
            >
              {es ? 'Simular rechazo' : 'Simulate decline'}
            </button>
          </Anchor>
        </div>
        <div className="lm-box lm-tint lm-stack">
          <h4>{es ? 'Resumen del pedido' : 'Order summary'}</h4>
          {!bag.length && (
            <small>
              {es
                ? 'Bolsa de ejemplo · dos prendas y cupón LMLL10'
                : 'Sample bag · two items and LMLL10 coupon'}
            </small>
          )}
          <Items items={summary.items} />
          <Totals {...summary} />
          <button className="lm-link" onClick={() => navigate('bag')}>
            ← {es ? 'Volver a la bolsa' : 'Return to bag'}
          </button>
        </div>
      </div>
    </>
  )
}
