import { useInterns } from '../contexts/intern-context'
import {
  calculateAverageScore,
  sortInternsByScore,
} from '../services/intern-service'
import SummaryBar from './SummaryBar'

// Container component: obtains data and prepares props for the UI component.
function SummaryBarContainer() {
  const { interns } = useInterns()

  return (
    <SummaryBar
      total={interns.length}
      present={interns.filter(intern => intern.isPresent).length}
      averageScore={calculateAverageScore(interns)}
      sortedInterns={sortInternsByScore(interns, 'desc')}
    />
  )
}

export default SummaryBarContainer
