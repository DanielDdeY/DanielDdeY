import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { asset } from '../data'
import { Back } from '../components'
import { useCommunity } from '../community'
export default function Pet() {
  const { t, hat, setHat, go } = useCommunity()
  const [happy, jump] = useState(false)
  const hats = [t('Sin gorro', 'No hat'), t('Clásico', 'Classic'), t('Fiesta', 'Party')]
  return (
    <>
      <Back home title={t('Mi Cuy', 'My guinea pig')} />
      <div className="av-row">
        <b>Inti</b>
        <span className="av-balance">
          <img src={asset + 'ficha.svg'} alt={t('Fichas', 'Coins')} />
          25
        </span>
      </div>
      <Anchor name="pet">
        <button
          aria-label={t('Saludar a Inti', 'Say hello to Inti')}
          className="av-stage"
          onClick={() => jump(!happy)}
          style={{ backgroundImage: 'url(' + asset + 'fondo.png)' }}
        >
          <span key={Number(happy)} className="av-cuy">
            <img src={asset + 'cuy-base.png'} alt="Inti" />
            {hat > 0 && (
              <img
                className={'av-hat av-hat' + hat}
                src={asset + (hat === 1 ? 'sombrero' : 'fiesta') + '.svg'}
                alt={hats[hat]}
              />
            )}
          </span>
          {happy && <span className="av-heart">♥</span>}
        </button>
      </Anchor>
      <b>{t('Mis accesorios', 'My accessories')}</b>
      <div className="av-hats">
        {hats.map((label, i) => (
          <button key={i} aria-pressed={hat === i} onClick={() => setHat(i)}>
            {label}
          </button>
        ))}
      </div>
      <small>
        {t(
          'Prueba dos accesorios de ejemplo sin gastar fichas.',
          'Try two sample accessories without spending coins.',
        )}
      </small>
      <button className="av-action" onClick={() => go('community')}>
        {t('Volver a Comunidad', 'Back to Community')}
      </button>
    </>
  )
}
