import { createContext, useContext, useState } from 'react'
import { useViewer } from '../../features/projects/viewer'
import { usePreferences } from '../../hooks/preferences'
import { favors, listings, type Favor, type Listing } from './data'

export function useCommunityState() {
  const { lang } = usePreferences()
  const { navigate, architecture, showFlow, screen, pause } = useViewer()
  const t = (es: string, en: string) => (lang === 'es' ? es : en)
  const [tab, setTab] = useState(0)
  const [requests, setRequests] = useState(favors)
  const [services, setServices] = useState(listings)
  const [offered, setOffered] = useState<number[]>([])
  const [replies, setReplies] = useState<number[]>([])
  const [confirmed, setConfirmed] = useState<number[]>([])
  const [ordered, setOrdered] = useState<number[]>([])
  const [attending, setAttending] = useState(false)
  const [hat, setHat] = useState(1)
  const [notice, setNotice] = useState(false)
  function go(id: string) {
    setNotice(false)
    navigate(id)
  }
  function publish(post: Omit<Favor, 'id' | 'author' | 'mine'> | Omit<Listing, 'id' | 'mine'>) {
    const help = 'description' in post
    if (help)
      setRequests((prev) => [
        { ...post, id: prev.length + 1, author: 'Valeria R.', mine: true },
        ...prev,
      ])
    else setServices((prev) => [{ ...post, id: prev.length + 1, mine: true }, ...prev])
    setTab(help ? 0 : 1)
    setNotice(true)
    navigate('community')
    if (architecture) showFlow(help ? 'help-write' : 'service-write')
  }
  return {
    t,
    lang,
    tab,
    setTab,
    requests,
    services,
    offered,
    setOffered,
    replies,
    setReplies,
    confirmed,
    setConfirmed,
    ordered,
    setOrdered,
    attending,
    setAttending,
    hat,
    setHat,
    notice,
    setNotice,
    go,
    publish,
    screen,
    pause,
  }
}
export const CommunityContext = createContext<ReturnType<typeof useCommunityState> | null>(null)
export function useCommunity() {
  const c = useContext(CommunityContext)
  if (!c) throw new Error('Missing AyniVeci shell')
  return c
}
