import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { asset } from '../data'
import { Sheet } from '../components'
import { useCommunity } from '../community'
export default function Home() {
  const { t, go, pause, offered, ordered, requests, services } = useCommunity()
  const [sheet, setSheet] = useState('')
  function open(s: string) {
    pause()
    setSheet(s)
  }
  return (
    <>
      <div className="av-row av-header">
        <button
          className="av-icon"
          onClick={() => open('menu')}
          aria-label={t('Abrir menú', 'Open menu')}
        >
          <Menu />
        </button>
        <b>AYNI VECI</b>
        <button
          className="av-icon"
          onClick={() => open('bell')}
          aria-label={t('Notificaciones', 'Notifications')}
        >
          <img src={asset + 'Notificaciones.svg'} width={21} alt="" />
        </button>
      </div>
      <Anchor name="profile" className="av-profile">
        <div className="av-avatar">VR</div>
        <div>
          <b>Valeria R.</b>
          <small>Ate</small>
          <span className="av-balance">
            ★ {t('Nivel', 'Level')} 2 · 120 XP ·{' '}
            <img alt={t('Fichas', 'Coins')} src={asset + 'ficha.svg'} />
            25
          </span>
        </div>
        <button
          className="av-sos"
          onClick={() => open('sos')}
          aria-label={t('Ver información del SOS', 'About SOS')}
        >
          ¡SOS!<span>{t('Emergencia', 'Emergency')}</span>
        </button>
      </Anchor>
      <button className="av-pet-link" onClick={() => go('pet')}>
        <span>
          <img src={asset + 'cuy-logo.png'} alt="" />
        </span>
        <span>
          <b>{t('Mi Cuy', 'My guinea pig')}</b>
          <small>{t('Compañero barrial', 'Neighborhood buddy')}</small>
          <strong>{t('Visitar a mi Cuy', 'Visit my guinea pig')}</strong>
        </span>
      </button>
      <button className="av-outline" onClick={() => go('community')}>
        {t('Explorar comunidad', 'Explore community')}
      </button>
      {sheet && (
        <Sheet
          title={
            sheet === 'sos'
              ? t('SOS de ejemplo', 'Sample SOS')
              : sheet === 'menu'
                ? 'AyniVeci'
                : t('Actividad de la maqueta', 'Demo activity')
          }
          close={() => setSheet('')}
        >
          {sheet === 'sos' ? (
            <p>
              {t(
                'Este control es ilustrativo. La maqueta no envía alertas, mensajes ni ubicaciones.',
                'This is a visual preview. It cannot send alerts, messages or locations.',
              )}
            </p>
          ) : sheet === 'menu' ? (
            <>
              <button className="av-choice" onClick={() => go('pet')}>
                {t('Mi mascota', 'My pet')}
              </button>
              <button className="av-choice" onClick={() => go('community')}>
                {t('Comunidad', 'Community')}
              </button>
            </>
          ) : (
            <>
              <span>
                {t('Ayudas ofrecidas', 'Offers of help')} · {offered.length}
              </span>
              <span>
                {t('Solicitudes de servicios', 'Service requests')} · {ordered.length}
              </span>
              <span>
                {t('Tus publicaciones', 'Your posts')} ·{' '}
                {requests.filter((p) => p.mine).length + services.filter((s) => s.mine).length}
              </span>
            </>
          )}
        </Sheet>
      )}
    </>
  )
}
