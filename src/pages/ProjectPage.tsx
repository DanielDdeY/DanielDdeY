import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-react'
import { usePreferences } from '../hooks/preferences'
import { projects } from '../projects'
import NotFoundPage from './NotFoundPage'
import { techName } from '../data/technologies'
import { ProjectViewer } from '../features/projects/ProjectViewer'
export default function ProjectPage() {
  const { id } = useParams()
  const { lang, t } = usePreferences()
  const p = projects.find((item) => item.id === id)
  if (!p) return <NotFoundPage />
  const branch = p.repoUrl?.split('/tree/')[1]?.split('/')[0]
  return (
    <article className={p.screens.length ? 'detail demo-page' : 'detail'}>
      <Link to="/#work">
        <ArrowLeft size={17} />
        {t('back')}
      </Link>
      <h1>{p.title}</h1>
      {branch ? (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="m-0 text-lg">{p.tagline[lang]}</h2>
          <a className="btn" href={p.repoUrl} target="_blank" rel="noreferrer">
            <GitBranch size={16} /> {t('repo')} · {branch} <ArrowUpRight size={16} />
          </a>
        </div>
      ) : (
        <h2>{p.tagline[lang]}</h2>
      )}
      {p.screens.length > 0 && <ProjectViewer key={p.id} project={p} />}
      <ul className="tags">
        {p.techIds.map((item) => (
          <li key={item}>{techName(item)}</li>
        ))}
      </ul>
      <p>{p.description[lang]}</p>
      {p.limits?.map((item) => (
        <p className="demo-limit" key={item.es}>
          {item[lang]}
        </p>
      ))}
      {p.repoUrl && !branch && (
        <a className="btn primary" href={p.repoUrl} target="_blank" rel="noreferrer">
          {t('repo')}
          <ArrowUpRight size={17} />
        </a>
      )}
    </article>
  )
}
