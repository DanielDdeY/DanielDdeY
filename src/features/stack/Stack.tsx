import { useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  Check,
  Cpu,
  Database,
  Monitor,
  Server,
  Terminal,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { techName, type TechId } from '../../data/technologies'
import { projects } from '../../projects'
import { usePreferences } from '../../hooks/preferences'
import './stack.css'

const icons = { backend: Server, systems: Cpu, frontend: Monitor, data: Database, tools: Terminal }
const stack = profile.stack.flatMap<TechId>((group) => group.ids)
const label = (id: TechId) => (id === 'react' ? 'React' : techName(id))
const matrix = projects.map((project) => ({
  project,
  ids: stack.filter(
    (id) =>
      project.techIds.includes(id) ||
      ((id === 'git' || id === 'github') && project.repoUrl?.startsWith('https://github.com/')),
  ),
}))

export function Stack() {
  const { lang, t } = usePreferences()
  const [selection, select] = useState<{ tech: TechId } | { project: string } | null>(null)
  const tech = selection && 'tech' in selection ? selection.tech : null
  const row =
    selection && 'project' in selection
      ? matrix.find((r) => r.project.id === selection.project)
      : null
  const related = tech ? matrix.filter((r) => r.ids.includes(tech)) : []
  const names = related.map((r) => r.project.title)
  const message = tech
    ? label(tech) + ' · ' + (names.join(', ') || t('outside'))
    : row
      ? row.project.title + ' · ' + (row.ids.map(label).join(', ') || t('otherStack'))
      : t('compare')
  return (
    <section
      className="tech"
      id="stack"
      tabIndex={-1}
      aria-labelledby="stack-title"
      onKeyDown={(e) => {
        if (e.key === 'Escape') select(null)
      }}
    >
      <h2 id="stack-title">{t('stack')}</h2>
      <div className="stack-intro">
        <p role="status" aria-atomic="true">
          {message}
        </p>
        {selection && (
          <button
            className="square"
            onClick={() => {
              select(null)
              document.getElementById('stack')?.focus({ preventScroll: true })
            }}
            aria-label={t('clear')}
            title={t('clear')}
          >
            <X />
          </button>
        )}
      </div>
      <div className="stack-grid">
        <div className="stack-groups">
          {profile.stack.map(({ group, label: title, ids }) => {
            const Icon = icons[group]
            return (
              <div
                className="stack-group"
                role="group"
                aria-labelledby={'group-' + group}
                key={group}
              >
                <h3 id={'group-' + group}>
                  <Icon size={18} />
                  {title[lang]}
                </h3>
                <div className="stack-choices">
                  {ids.map((id) => {
                    const matched = row?.ids.includes(id)
                    return (
                      <button
                        key={id}
                        aria-pressed={tech === id}
                        data-match={matched}
                        onClick={() => select(tech === id ? null : { tech: id })}
                      >
                        {label(id)}
                        {matched && <Check size={14} />}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        <div className="stack-projects" role="group" aria-labelledby="related-projects">
          <h3 id="related-projects">{t('work')}</h3>
          {matrix.map((entry) => {
            const { project } = entry
            const Icon = project.icon ?? Activity
            const matched = related.includes(entry)
            return (
              <div key={project.id} className="stack-project">
                <button
                  aria-pressed={row === entry}
                  data-match={matched}
                  onClick={() => select(row === entry ? null : { project: project.id })}
                >
                  <span className={'stack-icon ' + project.id}>
                    <Icon size={18} />
                  </span>
                  {project.title}
                  {matched && <Check size={17} />}
                </button>
                <Link
                  to={'/projects/' + project.id}
                  aria-label={t('details') + ' · ' + project.title}
                >
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
