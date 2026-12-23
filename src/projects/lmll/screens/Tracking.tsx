import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { code } from '../order'
import { Title, Progress } from '../parts'
import { useShop } from '../shop'
export default function Tracking() {
  const { es, order, stage, setStage, navigate } = useShop()
  const [value, setValue] = useState(code(order))
  const [found, setFound] = useState<boolean | null>(true)
  return (
    <>
      <Title text={es ? 'Rastrear pedido' : 'Track order'} />
      <div className="lm-columns">
        <Anchor name="tracking" className="lm-box lm-stack">
          <form
            className="lm-stack"
            onSubmit={(e) => {
              e.preventDefault()
              setFound(value.trim().toUpperCase() === code(order))
            }}
          >
            <label className="lm-stack">
              {es ? 'Código de seguimiento' : 'Tracking code'}
              <input
                value={value}
                onChange={(e) => {
                  setFound(null)
                  setValue(e.target.value)
                }}
                maxLength={24}
              />
            </label>
            <button className="lm-btn">{es ? 'Consultar pedido' : 'Find order'}</button>
          </form>
          {found === false && (
            <div role="alert">
              {es ? 'Código no encontrado. Prueba con ' : 'Code not found. Try '}
              {code(order)}.
            </div>
          )}
          {found && (
            <>
              <h4>{code(order)}</h4>
              <Progress stage={stage} />
              <button className="lm-btn outline-btn" onClick={() => setStage((stage + 1) % 3)}>
                {
                  (es
                    ? ['Simular despacho', 'Simular entrega', 'Reiniciar seguimiento']
                    : ['Simulate dispatch', 'Simulate delivery', 'Reset tracking'])[stage]
                }
              </button>
              <button className="lm-link" onClick={() => navigate('receipt')}>
                {es ? 'Ver comprobante' : 'View receipt'}
              </button>
            </>
          )}
        </Anchor>
        <div className="lm-box lm-tint lm-stack">
          <h4>{es ? '¿Cómo funciona?' : 'How does it work?'}</h4>
          <p>
            {es
              ? 'La tienda prepara las prendas cuando confirma el pago. El pedido pasa a «En camino» al salir a reparto. El repartidor confirma la entrega con el PIN del cliente.'
              : 'The store prepares the items once payment is confirmed. The order is marked on the way at dispatch. The courier confirms delivery using the customer’s PIN.'}
          </p>
          <small>
            {es
              ? 'En esta maqueta solo puedes consultar el último pedido y simular sus cambios de estado.'
              : 'This demo lets you look up the most recent order and simulate its progress.'}
          </small>
          <button className="lm-link" onClick={() => navigate('claims')}>
            {es ? 'Libro de reclamaciones' : 'Complaints book'}
          </button>
        </div>
      </div>
    </>
  )
}
