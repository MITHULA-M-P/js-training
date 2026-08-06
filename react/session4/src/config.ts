import { assert } from './utils/assert'

const appName = import.meta.env.VITE_APP_NAME

assert(
  typeof appName === 'string' && appName.trim().length > 0,
  `config: expected VITE_APP_NAME to be a non-empty string, got: ${String(appName)}`
)

export const config = { appName }
