import { CircleCheck, ShoppingBag } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { swatches } from '../catalog'
import { Like, Photo, Quantity } from '../parts'
import { money, unit } from '../order'
import { useShop } from '../shop'
export default function Product() {
  const { selection: i, select, translate, es, lang, add, navigate } = useShop()
  const p = i.product
  return (
    <>
      <div className="lm-crumb">
        <button onClick={() => navigate('catalog')}>← {es ? 'Colección' : 'Collection'}</button> /{' '}
        {translate(p.category)} / {p.name[lang]}
      </div>
      <div className="lm-detail">
        <Photo product={p} />
        <div className="lm-stack">
          <span className="lm-cap lm-gold">
            {translate(p.category)} · {translate(p.gender)}
          </span>
          <h3>{p.name[lang]}</h3>
          <div>
            <strong className="lm-price">{money(unit(i))}</strong>{' '}
            <small>{es ? 'IGV incluido' : 'VAT included'}</small>
          </div>
          <p>{p.description[lang]}.</p>
          <Anchor name="variants">
            Color · <strong>{translate(i.color)}</strong>
            <div className="lm-options">
              {p.colors.map((c) => (
                <button
                  className="lm-swatch"
                  key={c}
                  aria-label={translate(c)}
                  title={translate(c)}
                  aria-pressed={i.color === c}
                  onClick={() => select({ ...i, color: c })}
                >
                  <i style={{ background: swatches[c] }} />
                </button>
              ))}
            </div>
            {es ? 'Talla' : 'Size'} · <strong>{translate(i.size)}</strong>
            <div className="lm-options">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  aria-pressed={s === i.size}
                  onClick={() => select({ ...i, size: s })}
                >
                  {translate(s)}
                </button>
              ))}
            </div>
            {p.sizes.length > 1 && (
              <small>
                {es ? 'Recargo por talla' : 'Size surcharge'} {p.sizes.at(-1)} · + S/ 5.00
              </small>
            )}
          </Anchor>
          <div className="lm-row lm-success">
            <span>
              <CircleCheck size={15} /> {es ? 'Disponible' : 'In stock'}
            </span>
          </div>
          <div className="lm-buy">
            <Quantity value={i.quantity} change={(quantity) => select({ ...i, quantity })} />
            <button className="lm-btn" onClick={add}>
              <ShoppingBag size={16} />
              {es ? 'Agregar a la bolsa' : 'Add to bag'}
            </button>
            <Like product={p} />
          </div>
        </div>
      </div>
    </>
  )
}
