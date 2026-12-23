import { useState, type PropsWithChildren } from 'react'
import {
  Home,
  MapPin,
  Plus,
  UsersRound,
  ShieldPlus,
  HeartHandshake,
  Store,
  ChevronRight,
  Backpack,
  MapPinned,
} from 'lucide-react'
import { CommunityContext, useCommunityState } from './community'
import { Sheet } from './components'
import './ayniveci.css'
export default function Shell({ children }: PropsWithChildren) {
  const c = useCommunityState()
  const { t, go, pause, screen } = c
  const [sheet, setSheet] = useState('')
  const close = () => setSheet('')
  function visit(id: string) {
    close()
    go(id)
  }
  const nav = [
    { id: 'home', label: t('Inicio', 'Home'), icon: Home },
    { id: 'map', label: t('Mapa', 'Map'), icon: MapPin },
    { id: 'new', label: t('Publicar', 'Post'), icon: Plus },
    { id: 'community', label: t('Comunidad', 'Community'), icon: UsersRound },
    { id: 'guide', label: t('Ayuda', 'Help'), icon: ShieldPlus },
  ]
  return (
    <CommunityContext.Provider value={c}>
      <div className="av">
        <div className="av-content" key={screen.id}>
          {children}
        </div>
        {['community', 'home'].includes(screen.id) && (
          <nav aria-label={t('Navegación de AyniVeci', 'AyniVeci navigation')} className="av-nav">
            {nav.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                aria-pressed={screen.id === id}
                onClick={() => {
                  if (id === 'home' || id === 'community') visit(id)
                  else {
                    pause()
                    setSheet(id)
                  }
                }}
              >
                <span className={id === 'new' ? 'av-plus' : ''}>
                  <Icon size={id === 'new' ? 26 : 22} />
                </span>
                {label}
              </button>
            ))}
          </nav>
        )}
        {sheet === 'new' && (
          <Sheet
            title={t('¿Qué deseas publicar hoy?', 'What would you like to post?')}
            close={close}
          >
            <p>{t('Selecciona una categoría', 'Choose a category')}</p>
            <button className="av-choice" onClick={() => visit('help')}>
              <HeartHandshake />
              <span>
                <b>{t('Ayuda', 'Help')}</b>
                <small>
                  {t('Cadena de favores sin dinero', 'Neighbors helping each other for free')}
                </small>
              </span>
              <ChevronRight />
            </button>
            <button className="av-choice" onClick={() => visit('service')}>
              <Store />
              <span>
                <b>{t('Servicios', 'Services')}</b>
                <small>{t('Oficios y productos del barrio', 'Local products and services')}</small>
              </span>
              <ChevronRight />
            </button>
          </Sheet>
        )}
        {sheet === 'map' && (
          <Sheet title={t('Mapa', 'Map')} close={close}>
            <MapPinned size={32} />
            <p>
              {t(
                'La app original permite ubicar lugares y negocios. Esta maqueta usa Ate como barrio de ejemplo y no consulta tu ubicación.',
                'The original app maps places and businesses. This demo uses Ate as a sample district and never accesses your location.',
              )}
            </p>
            <button
              className="av-action"
              onClick={() => {
                c.setTab(1)
                visit('community')
              }}
            >
              {t('Ver negocios del barrio', 'Browse local businesses')}
            </button>
          </Sheet>
        )}
        {sheet === 'guide' && (
          <Sheet title={t('Ayuda y prevención', 'Help and prevention')} close={close}>
            <Backpack size={32} />
            <p>
              {t(
                'La app incluye una mochila de emergencia y un directorio. En este recorrido puedes pedir un favor a tus vecinos.',
                'The app includes an emergency backpack and directory. In this demo you can ask neighbors for a favor.',
              )}
            </p>
            <button className="av-action" onClick={() => visit('help')}>
              {t('Pedir ayuda vecinal', 'Ask neighbors for help')}
            </button>
          </Sheet>
        )}
      </div>
    </CommunityContext.Provider>
  )
}
