import { Check, Truck } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { code } from '../order'
import { Items, Progress, Totals } from '../parts'
import { useShop } from '../shop'
export default function Receipt() {
  const { order: o, stage, navigate, browse, es } = useShop()
  return (
    <>
      <div className="lm-thanks">
        <Check size={52} />
        <span className="lm-cap lm-gold">
          {es ? 'Pago aprobado' : 'Payment approved'} · {es ? 'Simulación' : 'Simulation'}
        </span>
        <h3>{es ? '¡Gracias por tu compra, Lucía!' : 'Thanks for your order, Lucía!'}</h3>
      </div>
      <div className="lm-columns">
        <div className="lm-stack">
          <div className="lm-box lm-stack">
            <span className="lm-cap">{es ? 'Código de seguimiento' : 'Tracking code'}</span>
            <strong className="lm-price">{code(o)}</strong>
            <Progress stage={stage} />
            <button className="lm-btn outline-btn" onClick={() => navigate('tracking')}>
              <Truck size={15} />
              {es ? 'Ver seguimiento' : 'View tracking'}
            </button>
          </div>
          <div className="lm-box">
            <span className="lm-cap">{es ? 'Tu compra' : 'Your purchase'}</span>
            <Items items={o.items} />
          </div>
        </div>
        <div className="lm-stack">
          <Anchor name="document" className="lm-box lm-stack lm-tint">
            <span className="lm-cap">{es ? 'Comprobante de ejemplo' : 'Sample document'}</span>
            <h4>
              {o.invoice ? (es ? 'Factura' : 'Invoice') : es ? 'Boleta' : 'Receipt'}{' '}
              {o.invoice ? 'F' : 'B'}001-{String(o.number).padStart(6, '0')}
            </h4>
            <div>
              {o.method} · {o.district}
            </div>
            <Totals {...o} />
            <small>
              {es
                ? 'Vista previa sin validez fiscal. No se realizó ningún cobro.'
                : 'Preview only. No tax validity or charge.'}
            </small>
          </Anchor>
          <button className="lm-btn" onClick={() => navigate('account')}>
            {es ? 'Ver en mis pedidos' : 'See my orders'}
          </button>
          <button className="lm-btn outline-btn" onClick={() => browse()}>
            {es ? 'Seguir comprando' : 'Continue shopping'}
          </button>
        </div>
      </div>
    </>
  )
}
