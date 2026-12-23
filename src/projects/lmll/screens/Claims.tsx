import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { code } from '../order'
import { Title } from '../parts'
import { useShop } from '../shop'
export default function Claims() {
  const { es, order, claims, setClaims, navigate } = useShop()
  const [complaint, choose] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  return (
    <>
      <Title text={es ? 'Libro de reclamaciones' : 'Complaints book'} />
      <div className="lm-columns">
        <Anchor name="claim" className="lm-stack lm-box">
          {submitted ? (
            <>
              <h4 role="status">
                {es ? 'Hoja' : 'Reference'} · REC-DEMO-{claims}
              </h4>
              <p>
                {es
                  ? 'Constancia de ejemplo. La reclamación se conserva solo en esta maqueta.'
                  : 'Sample acknowledgment. This record stays in the demo.'}
              </p>
              <button className="lm-link" onClick={() => setSubmitted(false)}>
                {es ? 'Otro ejemplo' : 'Another example'}
              </button>
            </>
          ) : (
            <>
              <h4>{es ? '1. Identificación del consumidor' : '1. Customer details'}</h4>
              <small>
                Lucía Rivera · {order.district} · {es ? 'Cliente de ejemplo' : 'Sample customer'}
              </small>
              <h4>{es ? '2. Identificación del bien' : '2. Product details'}</h4>
              <div>
                {code(order)} · {order.items[0].product.name[es ? 'es' : 'en']}
              </div>
              <h4>{es ? '3. Detalle de la reclamación' : '3. Complaint details'}</h4>
              <div className="lm-options">
                {[false, true].map((c) => (
                  <button key={String(c)} aria-pressed={c === complaint} onClick={() => choose(c)}>
                    {c ? (es ? 'Queja' : 'Service complaint') : es ? 'Reclamo' : 'Product claim'}
                  </button>
                ))}
              </div>
              <p>
                {complaint
                  ? es
                    ? 'La atención demoró más de lo previsto. Solicito una respuesta.'
                    : 'Service took longer than expected. I would like a response.'
                  : es
                    ? 'Recibí una talla distinta a la solicitada. Quisiera cambiar el producto.'
                    : 'I received the wrong size and would like an exchange.'}
              </p>
              <button
                className="lm-btn"
                onClick={() => {
                  setClaims(claims + 1)
                  setSubmitted(true)
                }}
              >
                {es ? 'Simular registro' : 'Simulate submission'}
              </button>
            </>
          )}
        </Anchor>
        <div className="lm-box lm-tint lm-stack">
          <h4>{es ? 'Caso de ejemplo' : 'Sample case'}</h4>
          <p>
            {es
              ? 'Elige entre un reclamo por el producto y una queja por la atención. Los datos están precargados y nada se envía a la tienda.'
              : 'Choose a product claim or a customer service complaint. All details are prefilled and nothing is sent to the store.'}
          </p>
          <button className="lm-link" onClick={() => navigate('account')}>
            {es ? 'Comparar permisos' : 'Compare permissions'}
          </button>
        </div>
      </div>
    </>
  )
}
