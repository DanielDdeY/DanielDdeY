import { Anchor } from '../../../features/projects/HotspotLayer'
import { code, quote, money } from '../order'
import { useShop } from '../shop'
export default function Account() {
  const { es, orders, stage, claims, navigate, admin, setAdmin, browse } = useShop()
  const amount = (o: (typeof orders)[number]) => quote(o.items, o.coupon, o.district).total
  const total = orders.reduce((sum, o) => sum + amount(o), 0)
  const pending = orders.length - (stage > 0 ? 1 : 0)
  const stats = [
    [es ? 'Ventas de hoy' : 'Sales today', money(total)],
    [es ? 'Ticket promedio' : 'Average order', money(Math.round(total / orders.length))],
    [es ? 'Por despachar' : 'Awaiting dispatch', pending],
    [es ? 'Reclamaciones' : 'Complaints', claims],
  ]
  return (
    <>
      <Anchor name="roles" className="lm-row lm-role">
        <span className="lm-cap">{es ? 'Simular vista por rol' : 'Preview by role'}</span>
        <div className="lm-options">
          {[false, true].map((a) => (
            <button key={String(a)} aria-pressed={admin === a} onClick={() => setAdmin(a)}>
              {a ? (es ? 'Administrador' : 'Administrator') : es ? 'Cliente' : 'Customer'}
            </button>
          ))}
        </div>
      </Anchor>
      <div className={admin ? 'lm-backoffice lm-stack' : 'lm-stack'}>
        <h3>
          {admin
            ? es
              ? 'Resumen del negocio'
              : 'Business overview'
            : es
              ? 'Mi cuenta'
              : 'My account'}
        </h3>
        {admin ? (
          <div className="lm-stats">
            {stats.map(([name, value]) => (
              <div key={name} className="lm-box">
                <small className="lm-cap">{name}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        ) : (
          <p>Lucía Rivera · {es ? 'Perfil de ejemplo' : 'Sample profile'}</p>
        )}
        <div className="lm-columns">
          <div className="lm-box lm-stack">
            <h4>
              {admin
                ? es
                  ? 'Últimos pedidos'
                  : 'Recent orders'
                : es
                  ? 'Mis pedidos'
                  : 'My orders'}
            </h4>
            {orders.map((o, i) => (
              <div key={o.number} className="lm-row">
                <div>
                  {code(o)}
                  <small className="lm-success">
                    {
                      (es
                        ? ['Pagado', 'En camino', 'Entregado']
                        : ['Paid', 'On the way', 'Delivered'])[i ? 0 : stage]
                    }
                  </small>
                </div>
                <strong>{money(amount(o))}</strong>
              </div>
            ))}
            <button className="lm-link" onClick={() => navigate('tracking')}>
              {es ? 'Ver último pedido' : 'View latest order'}
            </button>
          </div>
          <div className="lm-box lm-stack">
            <h4>{es ? 'Accesos del perfil' : 'Profile access'}</h4>
            <p>
              {admin
                ? es
                  ? 'El administrador puede gestionar el catálogo, el stock y los pedidos, responder reclamaciones y consultar ingresos. Aquí solo se muestra el resumen.'
                  : 'Administrators manage products, stock and orders, answer complaints and review sales. Only the summary is shown here.'
                : es
                  ? 'El cliente puede consultar sus compras, descargar comprobantes y guardar favoritos. Las ventas del negocio son privadas.'
                  : 'Customers can view their purchases, download receipts and save favorites. Store revenue is private.'}
            </p>
            <button className="lm-link" onClick={() => browse()}>
              {es ? 'Volver a la tienda' : 'Back to store'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
