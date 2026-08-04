export interface Intern {
  id: number
  name: string
  score: number
  role: string
  isPresent: boolean
}

export function filterInterns(
  interns: Intern[],
  searchTerm: string
): Intern[] {
  if (!searchTerm.trim()) {
    return interns
  }

  const term = searchTerm.toLowerCase()

  return interns.filter(
    intern =>
      intern.name.toLowerCase().includes(term) ||
      intern.role.toLowerCase().includes(term)
  )
}