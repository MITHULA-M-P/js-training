export interface Intern {
  id: number
  name: string
  score: number
  isPresent: boolean
  role: string
}

export type InternFormState = Omit<Intern, 'id'>
