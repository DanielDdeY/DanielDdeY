import { Link } from 'react-router-dom'
import { usePreferences } from '../hooks/preferences'
export default function NotFoundPage() {
  const { t } = usePreferences()
  return (
    <article className="detail">
      <h1>404</h1>
      <h2>{t('missing')}</h2>
      <Link className="btn primary" to="/">
        {t('top')}
      </Link>
    </article>
  )
}
