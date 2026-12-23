import type { PropsWithChildren } from 'react'
import { LockKeyhole, Minus, Square, X } from 'lucide-react'
type Props = PropsWithChildren<{ title: string }>
export function BrowserFrame({ title, children }: Props) {
  return (
    <div className="device browser-device">
      <div className="chrome-row" aria-hidden="true">
        <i />
        <span>
          <LockKeyhole size={12} />
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}
export function DesktopWindowFrame({ title, children }: Props) {
  return (
    <div className="device">
      <div className="chrome-row" aria-hidden="true">
        {title}
        <Minus className="ml-auto" size={14} />
        <Square size={12} />
        <X size={14} />
      </div>
      {children}
    </div>
  )
}
export function PhoneFrame({ children }: Props) {
  return (
    <div className="device phone-device">
      <div aria-hidden="true" />
      {children}
    </div>
  )
}
export const frames = {
  browser: BrowserFrame,
  phone: PhoneFrame,
  'desktop-window': DesktopWindowFrame,
}
