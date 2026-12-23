import { useLayoutEffect, useRef, type PropsWithChildren } from 'react'
import { ArrowLeft, X, Star } from 'lucide-react'
import { useCommunity } from './community'
export function Sheet({
  title,
  close,
  children,
}: PropsWithChildren<{ title: string; close: () => void }>) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useCommunity()
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="av-sheet"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="av-body">
        <div className="av-row">
          <h4>{title}</h4>
          <button aria-label={t('Cerrar', 'Close')} className="av-icon" onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Back({ title, home = false }: { title: string; home?: boolean }) {
  const { go, t } = useCommunity()
  return (
    <div className="av-row av-top">
      <button
        className="av-icon"
        aria-label={t('Volver', 'Back')}
        onClick={() => go(home ? 'home' : 'community')}
      >
        <ArrowLeft size={22} />
      </button>
      <h4>{title}</h4>
    </div>
  )
}
export function Badge({
  custom = false,
  service = false,
}: {
  custom?: boolean
  service?: boolean
}) {
  const { t } = useCommunity()
  return (
    <span className="av-badge" data-custom={custom}>
      <Star size={13} fill="currentColor" />
      {custom
        ? t('Con recompensa', 'With reward')
        : service
          ? t('+15 XP cliente', '+15 XP customer')
          : '+10 XP · ' + t('5 fichas', '5 coins')}
    </span>
  )
}
