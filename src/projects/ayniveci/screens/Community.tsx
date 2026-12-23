import { useState } from 'react'
import {
  Check,
  HeartHandshake,
  MapPin,
  ShoppingBag,
  BriefcaseBusiness,
  CalendarDays,
  Plus,
  UsersRound,
} from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { useCommunity } from '../community'
import { Badge, Sheet } from '../components'
import { tabs, categories, money, type Favor, type Listing } from '../data'

function HelpCard({ post: p }: { post: Favor }) {
  const { t, lang, offered, setOffered, confirmed, setConfirmed, replies, setReplies } =
    useCommunity()
  const done = confirmed.includes(p.id),
    accepted = offered.includes(p.id)
  const volunteer = replies.includes(p.id)
  return (
    <div className="av-card">
      <div className="av-row">
        <div>
          <b>
            {p.mine ? t('Tu solicitud', 'Your request') : t('Se necesita ayuda', 'Help needed')}
          </b>
          <small>{p.author}</small>
        </div>
        <Badge custom={!!p.reward} />
      </div>
      <p>{p.description[lang]}</p>
      <div className="av-row av-meta">
        {p.place[lang] && <MapPin size={15} />}
        <span>{p.place[lang]}</span>
        <span className="av-count">
          <UsersRound size={13} />
          {p.people}
        </span>
      </div>
      {p.reward && (
        <small>
          {t('Recompensa', 'Reward')} · {p.reward[lang]}
        </small>
      )}
      {p.mine ? (
        done ? (
          <b className="av-green">✓ {t('Ayuda confirmada', 'Help confirmed')} · Mateo G.</b>
        ) : volunteer ? (
          <div className="av-stack">
            <small>
              {t(
                'Mateo G. ofreció ayuda en la simulación.',
                'Mateo G. offered to help in the demo.',
              )}
            </small>
            <button className="av-action" onClick={() => setConfirmed([...confirmed, p.id])}>
              {t('Confirmar ayuda', 'Confirm help')}
            </button>
          </div>
        ) : (
          <button className="av-outline" onClick={() => setReplies([...replies, p.id])}>
            {t('Simular respuesta de un vecino', 'Simulate a neighbor’s reply')}
          </button>
        )
      ) : (
        <button
          className="av-soft"
          disabled={accepted}
          onClick={() => setOffered([...offered, p.id])}
        >
          {accepted ? <Check size={17} /> : <HeartHandshake size={17} />}
          {accepted ? t('Ayuda ofrecida', 'Help offered') : t('Ayudar', 'Help out')}
        </button>
      )}
    </div>
  )
}

function Services() {
  const { services, t, lang, ordered, setOrdered, pause } = useCommunity()
  const [category, filter] = useState(0)
  const [active, open] = useState<Listing>()
  const visible = services.filter((s) => !category || s.category === category)
  return (
    <>
      <div className="av-chips">
        {categories.map((cat, i) =>
          i === 0 || services.some((s) => s.category === i) ? (
            <button aria-pressed={i === category} key={cat.es} onClick={() => filter(i)}>
              {cat[lang]}
            </button>
          ) : null,
        )}
      </div>
      {visible.map((s) => (
        <div key={s.id} className="av-card">
          <div className="av-row">
            <b>{s.title[lang]}</b>
            <Badge service />
          </div>
          <p>{s.info[lang]}</p>
          <div className="av-row">
            <b className="av-green">{money(s.price)}</b>
            <small>{categories[s.category][lang]}</small>
          </div>
          <button
            className="av-action"
            onClick={() => {
              pause()
              open(s)
            }}
          >
            {s.stock ? <ShoppingBag size={16} /> : <BriefcaseBusiness size={16} />}
            {s.mine
              ? t('Ver solicitudes', 'View requests')
              : ordered.includes(s.id)
                ? t('Solicitud enviada', 'Request sent')
                : s.stock
                  ? t('Pedir', 'Order')
                  : t('Contratar', 'Hire')}
          </button>
        </div>
      ))}
      {active && (
        <Sheet title={active.title[lang]} close={() => open(undefined)}>
          <span className="av-green">
            {categories[active.category][lang]} · {money(active.price)}
          </span>
          <p>{active.info[lang]}</p>
          <div className="av-row">
            {t('Medio de pago', 'Payment method')}
            <b>{active.method}</b>
          </div>
          {active.stock && (
            <div className="av-row">
              Stock<b>{active.stock}</b>
            </div>
          )}
          <small>
            {t(
              'Al confirmar el servicio, el cliente recibe 15 XP, el proveedor 25 XP y ambos reciben 5 fichas.',
              'Once confirmed, the customer earns 15 XP, the provider 25 XP and each receives 5 coins.',
            )}
          </small>
          {active.mine ? (
            <p>{t('Aún no hay solicitudes.', 'No requests yet.')}</p>
          ) : ordered.includes(active.id) ? (
            <b className="av-green">
              {t(
                'Solicitud simulada. No se contactó a nadie.',
                'Simulated request. No one was contacted.',
              )}
            </b>
          ) : (
            <button className="av-action" onClick={() => setOrdered([...ordered, active.id])}>
              {t('Simular solicitud', 'Simulate request')}
            </button>
          )}
        </Sheet>
      )}
    </>
  )
}

export default function Community() {
  const { lang, t, tab, setTab, requests, go, attending, setAttending, notice, setNotice } =
    useCommunity()
  return (
    <>
      <h4>{t('Comunidad', 'Community')}</h4>
      <Anchor name="tabs" className="av-tabs">
        {tabs.map((s, i) => (
          <button
            key={i}
            aria-pressed={tab === i}
            onClick={() => {
              setTab(i)
              setNotice(false)
            }}
          >
            {s[lang]}
          </button>
        ))}
      </Anchor>
      {notice && (
        <div role="status" className="av-feedback">
          <Check size={15} />
          {t('Publicación creada en la maqueta.', 'Post created in the demo.')}
        </div>
      )}
      <Anchor name="feed" className="av-feed" key={tab}>
        {tab < 2 && (
          <button className="av-text" onClick={() => go(tab === 0 ? 'help' : 'service')}>
            <Plus size={17} />
            {tab === 0
              ? t('Pedir ayuda', 'Ask for help')
              : t('Publicar un negocio', 'Post a business')}
          </button>
        )}
        {tab === 0 && requests.map((p) => <HelpCard post={p} key={p.id} />)}
        {tab === 1 && <Services />}
        {tab === 2 && (
          <div className="av-card">
            <div className="av-row">
              <CalendarDays />
              <b>{t('Jornada de limpieza del parque', 'Park cleanup day')}</b>
            </div>
            <p>
              {t(
                'Este sábado a las 10 a. m. en el Parque Central de Ate. Trae guantes y una bolsa.',
                'This Saturday at 10 a.m. at Central Park in Ate. Bring gloves and a bag.',
              )}
            </p>
            <button
              aria-pressed={attending}
              className="av-soft"
              onClick={() => setAttending(!attending)}
            >
              {attending
                ? t('✓ Voy · Cancelar asistencia', '✓ Going · Cancel RSVP')
                : t('Voy', 'Going')}
            </button>
          </div>
        )}
        {tab === 3 && (
          <div className="av-card">
            <b>{t('Ranking del barrio · Ate', 'Neighborhood ranking · Ate')}</b>
            {['Andrea R.', 'Mateo G.', 'Valeria R.'].map((name, i) => (
              <div key={name} className="av-row av-score">
                <span>
                  {i + 1}. {name}
                </span>
                <b>{[240, 185, 120][i]} XP</b>
              </div>
            ))}
            <button className="av-soft" onClick={() => go('home')}>
              {t('Ver mi perfil', 'See my profile')}
            </button>
          </div>
        )}
      </Anchor>
    </>
  )
}
