import type { ComponentType, LazyExoticComponent, PropsWithChildren } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { Text } from '../data/profile'
export type { Lang, Text as LocalizedText } from '../data/profile'
export type FrameType = 'desktop-window' | 'browser' | 'phone'
export interface Hotspot {
  id: string
  anchor: string
  label: Text
  techIds: string[]
  explanation: Text
  realWorld: Text
  flowId?: string
}
export interface FlowStep {
  layer: Text
  label: Text
  techId?: string
  description: Text
}
export interface Flow {
  id: string
  title: Text
  steps: FlowStep[]
}
export interface ProjectScreen {
  id: string
  title: Text
  component: LazyExoticComponent<ComponentType>
  hotspots: Hotspot[]
}
export interface TourStep {
  screenId: string
  hotspotId?: string
  text: Text
}
export interface Project {
  id: string
  order: number
  title: string
  tagline: Text
  description: Text
  frame: FrameType
  techIds: string[]
  screens: ProjectScreen[]
  flows: Flow[]
  tour: TourStep[]
  limits?: Text[]
  repoUrl?: string
  liveUrl?: string
  icon?: LucideIcon
  shell?: LazyExoticComponent<ComponentType<PropsWithChildren>>
}
