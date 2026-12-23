import { useState, useEffect } from 'react'
import { Check, Copy, ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePreferences } from '../../hooks/preferences'
import { profile } from '../../data/profile'
import { Socials } from '../../components/layout/Socials'

export function Contact() {
  const { t, lang } = usePreferences()
  const [feedback, setFeedback] = useState<'copied' | 'failed' | null>(null)
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(null), 3000)
    return () => clearTimeout(timer)
  }, [feedback])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('copied')
    } catch {
      setFeedback('failed')
    }
  }
  return (
    <footer id="contact" tabIndex={-1}>
      <h2>
        {t('talk')}
        <span className="period">.</span>
      </h2>
      <p className="contact-intro">{profile.contact[lang]}</p>
      <div className="address">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <button className="square" onClick={copy} aria-label={t('copy')} title={t('copy')}>
          {feedback === 'copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <p role="status">{feedback ? t(feedback) : ''}</p>
      <div className="socials">
        <Socials />
        <Link className="ml-auto" to="/" aria-label={t('top')} title={t('top')}>
          <ArrowUp />
        </Link>
      </div>
    </footer>
  )
}
