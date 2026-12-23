import { createContext, useContext } from 'react'
import type { ProjectScreen } from '../../types/project'
export interface ViewerState {
  screen: ProjectScreen
  architecture: boolean
  highlight?: string
  navigate: (id: string) => void
  showFlow: (id: string) => void
  pause: () => void
}
export const ViewerContext = createContext<ViewerState | null>(null)
export function useViewer() {
  const state = useContext(ViewerContext)
  if (!state) throw new Error('Missing ProjectViewer')
  return state
}
