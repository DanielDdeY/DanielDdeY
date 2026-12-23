import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useCommunity } from '../community'
import { Back } from '../components'
import { tx } from '../data'
const example = tx(
  '¿Me ayudan a llevar unos libros a la biblioteca del barrio?',
  'Could someone help me take some books to the neighborhood library?',
)
export default function Help() {
  const { t, publish, lang } = useCommunity()
  const [description, edit] = useState<string>()
  const [people, setPeople] = useState(1)
  const [place, setPlace] = useState<string>()
  const [reward, setReward] = useState(false)
  const [gift, setGift] = useState<string>()
  const message = description ?? example[lang]
  const location = tx('Biblioteca de Ate', 'Ate Library')
  const thanks = tx('Una limonada', 'A lemonade')
  return (
    <>
      <Back title={t('Ayuda', 'Help')} />
      <form
        className="av-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!message.trim()) return
          publish({
            description: description === undefined ? example : tx(description.trim()),
            people,
            place: place === undefined ? location : tx(place.trim()),
            reward: reward ? (gift?.trim() ? tx(gift.trim()) : thanks) : undefined,
          })
        }}
      >
        <Anchor name="draft" className="av-stack">
          <label>
            {t('Descripción (Obligatorio)', 'Description (required)')}
            <textarea
              rows={3}
              required
              maxLength={220}
              value={message}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          <label>
            {t('Celular de WhatsApp', 'WhatsApp number')}
            <input readOnly value={t('9•• ••• ••• · De ejemplo', '9•• ••• ••• · Sample')} />
          </label>
          <label>
            {t('Cantidad de personas', 'People needed')}
            <input
              required
              type="number"
              min="1"
              max="300"
              value={people || ''}
              onChange={(e) => setPeople(Number(e.target.value))}
            />
          </label>
          <label>
            {t('Ubicación específica (Opcional)', 'Specific location (optional)')}
            <input
              maxLength={50}
              value={place ?? location[lang]}
              onChange={(e) => setPlace(e.target.value)}
            />
          </label>
        </Anchor>
        <label className="av-toggle">
          {t('Recompensa', 'Reward')}
          <input
            type="checkbox"
            role="switch"
            checked={reward}
            onChange={(e) => setReward(e.target.checked)}
          />
        </label>
        {reward && (
          <label>
            {t('¿Qué ofreces?', 'What are you offering?')}
            <input
              maxLength={60}
              value={gift ?? thanks[lang]}
              onChange={(e) => setGift(e.target.value)}
            />
          </label>
        )}
        <Anchor name="send-help">
          <button className="av-action" disabled={!message.trim()}>
            {t('Publicar', 'Post')}
          </button>
        </Anchor>
        <small>
          {t(
            'Usa datos ficticios. La solicitud solo aparecerá en esta maqueta.',
            'Use fictional details. The request appears only in this demo.',
          )}
        </small>
      </form>
    </>
  )
}
