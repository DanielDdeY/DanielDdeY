import { Link } from 'react-router-dom'
import { ArrowUpRight, Activity, PlayCircle } from 'lucide-react'
import { projects } from '../../projects'
import { usePreferences } from '../../hooks/preferences'

export function Projects() {
  const { lang, t } = usePreferences()
  return (
    <section id="work" tabIndex={-1} aria-labelledby="featured-title">
      <h2 id="featured-title">{t('featured')}</h2>
      <div className="projects">
        {projects.map((project) => {
          const Icon = project.icon ?? Activity
          const demo = project.screens.length > 0
          return (
            <Link key={project.id} className="project" to={'/projects/' + project.id}>
              <span className={'project-icon ' + project.id}>
                <Icon size={27} />
              </span>
              <div>
                <h3>{project.title}</h3>
                <p>{project.tagline[lang]}</p>
              </div>
              <span className="demo-label">
                {demo && <PlayCircle size={16} />}
                {t(demo ? 'demo' : 'details')}
              </span>
              <ArrowUpRight className="project-arrow" size={22} />
            </Link>
          )
        })}
      </div>
    </section>
  )
}
