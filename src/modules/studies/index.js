import { lazy } from 'react'
import { icons } from '../../core/icons'
import StudiesCard from './StudiesCard'

export default {
  id: 'studies',
  name: 'Studies',
  icon: icons.studies,
  Page: lazy(() => import('./StudiesPage')),
  DashboardCard: StudiesCard,
}
