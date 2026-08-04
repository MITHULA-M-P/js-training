import type { Intern } from '../types/intern'

interface SummaryBarProps {
  total: number
  present: number
  averageScore: number
  sortedInterns: Intern[]
}

// Presentational component: it renders values supplied by its container.
function SummaryBar({ total, present, averageScore, sortedInterns }: SummaryBarProps) {
  return (
    <div
      style={{
        padding: '12px',
        background: '#f9f9f9',
        border: '1px solid #ddd',
        borderRadius: '6px',
        marginBottom: '20px',
        display: 'flex',
        gap: '24px',
      }}
    >
      <p><strong>Total Interns:</strong> {total}</p>
      <p><strong>Present:</strong> {present}</p>
      <p><strong>Average Score:</strong> {averageScore}</p>
      <p>
        <strong>Scores:</strong>{' '}
        {sortedInterns.map(intern => `${intern.name} (${intern.score})`).join(', ')}
      </p>
    </div>
  )
}

export default SummaryBar
