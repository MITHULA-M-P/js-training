import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import SummaryBar from './SummaryBar'

test('renders the supplied summary values', () => {
  render(
    <SummaryBar
      total={4}
      present={3}
      averageScore={78}
      sortedInterns={[]}
    />
  )

  expect(screen.getByText(/total interns:/i).parentElement).toHaveTextContent('4')
  expect(screen.getByText(/present:/i).parentElement).toHaveTextContent('3')
  expect(screen.getByText(/average score:/i).parentElement).toHaveTextContent('78')
})
