import { mace } from './mace/project'
import { lmll } from './lmll/project'
import { ayniveci } from './ayniveci/project'
import { vizcash } from './vizcash/project'
import type { Project } from '../types/project'
export const projects: Project[] = [mace, lmll, ayniveci, vizcash].sort((a, b) => a.order - b.order)
