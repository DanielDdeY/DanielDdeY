import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useCommunity } from '../community'
import { Back } from '../components'
import { tx, classify, categories } from '../data'
const samples = [
  {
    title: tx('Paseo de perros', 'Dog walking'),
    info: tx(
      'Paseos de 30 minutos por el parque de Santa Clara.',
      '30-minute walks in Santa Clara Park.',
    ),
  },
  {
    title: tx('Tortas caseras', 'Homemade cakes'),
    info: tx(
      'Torta de zanahoria con nueces, por porción.',
      'Carrot cake with walnuts, by the slice.',
    ),
  },
]
export default function Service() {
  const { t, publish, lang } = useCommunity()
  const [sell, setSell] = useState(false)
  const [title, setTitle] = useState<string>()
  const [info, setInfo] = useState<string>()
  const [price, setPrice] = useState('12')
  const [stock, setStock] = useState('5')
  const [method, setMethod] = useState('Yape')
  const sample = samples[Number(sell)]
  const heading = title ?? sample.title[lang],
    body = info ?? sample.info[lang]
  const category = classify(heading, body)
  return (
    <>
      <Back title={t('Servicios', 'Services')} />
      <form
        className="av-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!heading.trim() || !body.trim()) return
          publish({
            title: title === undefined ? sample.title : tx(heading.trim()),
            info: info === undefined ? sample.info : tx(body.trim()),
            price: Number(price),
            stock: sell ? Number(stock) : undefined,
            category,
            method,
          })
        }}
      >
        <Anchor name="classifier" className="av-stack">
          <label>
            {t('Título (Obligatorio)', 'Title (required)')}
            <input
              required
              value={heading}
              maxLength={50}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            {t('Información (Obligatorio)', 'Information (required)')}
            <textarea
              required
              rows={2}
              maxLength={180}
              value={body}
              onChange={(e) => setInfo(e.target.value)}
            />
          </label>
          <small>
            {t('Categoría sugerida', 'Suggested category')} · <b>{categories[category][lang]}</b>
          </small>
        </Anchor>
        <div className="av-segments">
          <button type="button" aria-pressed={!sell} onClick={() => setSell(false)}>
            {t('Brindar servicio', 'Offer a service')}
          </button>
          <button type="button" aria-pressed={sell} onClick={() => setSell(true)}>
            {t('Vender', 'Sell')}
          </button>
        </div>
        <div className="av-pair">
          <label>
            {t('Monto a cobrar', 'Price')} (S/)
            <input
              value={price}
              type="number"
              min="0"
              step="0.01"
              required
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <label>
            {t('Medio de pago', 'Payment method')}
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Yape</option>
              <option>Plin</option>
            </select>
          </label>
        </div>
        {sell && (
          <label>
            {t('Cantidad / Stock', 'Quantity / Stock')}
            <input
              value={stock}
              type="number"
              min="1"
              step="1"
              required
              onChange={(e) => setStock(e.target.value)}
            />
          </label>
        )}
        <small>{t('Contacto de ejemplo', 'Sample contact')} · 9•• ••• •••</small>
        <Anchor name="send-service">
          <button className="av-action" disabled={!heading.trim() || !body.trim()}>
            {t('Publicar', 'Post')}
          </button>
        </Anchor>
        <small>
          {t('El anuncio se guarda solo en esta maqueta.', 'This listing stays in the demo.')}
        </small>
      </form>
    </>
  )
}
