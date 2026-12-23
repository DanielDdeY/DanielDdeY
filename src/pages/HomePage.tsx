import { ArrowUpRight, GraduationCap, BriefcaseBusiness } from 'lucide-react'
import { Hero } from '../features/hero/Hero'
import { Projects } from '../features/projects/Projects'
import { Stack } from '../features/stack/Stack'
import { Contact } from '../features/contact/Contact'
import { usePreferences } from '../hooks/preferences'
import { profile } from '../data/profile'

export default function HomePage() {
  const { t, lang } = usePreferences()
  const experience = profile.experience[lang].trim()
  const work = profile.work[lang].trim()
  const hasExperience = Boolean(experience || work)
  return (
    <>
      <Hero />
      <Projects />
      <Stack />
      <section id="study" tabIndex={-1}>
        <h2>{t(hasExperience ? 'timeline' : 'study')}</h2>
        <div className="timeline">
          <article>
            <GraduationCap />
            <h3>{profile.education[lang]}</h3>
            <p>{profile.university}</p>
          </article>
          {hasExperience && (
            <article>
              <BriefcaseBusiness />
              {experience && <h3>{experience}</h3>}
              {work && <p>{work}</p>}
            </article>
          )}
        </div>
        <h2>{t('badges')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {profile.badges.map((b) => (
            <article key={b.id} className="badge">
              <img
                loading="lazy"
                src={import.meta.env.BASE_URL + 'badges/' + b.image + '.png'}
                width={672}
                height={352}
                alt=""
              />
              <small>Cisco Networking Academy</small>
              <h3 lang="en">{b.title}</h3>
              <p>{b.topic[lang]}</p>
              <a
                href={'https://www.credly.com/badges/' + b.id + '/public_url'}
                target="_blank"
                rel="noreferrer"
                aria-label={t('verify') + ' · ' + b.title}
              >
                {t('verify')} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section id="about" className="about" tabIndex={-1}>
        <h2>{t('about')}</h2>
        {profile.about[lang].trim() && <p>{profile.about[lang]}</p>}
        <p>{profile.personal[lang]}</p>
      </section>
      <Contact />
    </>
  )
}
