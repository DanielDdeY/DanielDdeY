import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { usePreferences } from '../../hooks/preferences'
import { Socials } from '../../components/layout/Socials'
import { Workstation } from './Workstation'

export function Hero() {
  const { t, lang } = usePreferences()
  return (
    <section className="hero">
      <div className="intro">
        <div className="status">
          <span />
          {profile.availability[lang]}
        </div>
        <h1>
          {t('greeting')} {profile.name}
          <span className="period">.</span>
          <br />
          <span className="role">{profile.role[lang]}.</span>
        </h1>
        <p>{profile.intro[lang]}</p>
        <div className="actions">
          <Link className="btn primary" to="/#work">
            {t('view')} <ArrowDown size={17} />
          </Link>
          <a className="btn" href={'mailto:' + profile.email}>
            <Mail size={17} />
            {t('mail')}
          </a>
        </div>
        <div className="socials">
          <Socials />
          <span>
            <MapPin size={16} />
            {profile.location[lang]}
          </span>
        </div>
      </div>
      <Workstation />
    </section>
  )
}
