/*
Singleton Pattern

If the private constructor is removed:
- Anyone can create multiple Logger objects using new Logger().
- Different objects will have separate log storage.
- The shared logging behavior will break.

The problem can be detected by checking:
Logger.getInstance() === Logger.getInstance()
which should always return true.
*/

class Logger {
  private static instance: Logger | null = null

  private logs: string[] = []

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger()
    }

    return Logger.instance
  }

  log(message: string): void {
    const entry = `[${new Date().toISOString()}] ${message}`

    this.logs.push(entry)

    console.log(entry)
  }

  getLogs(): string[] {
    return [...this.logs]
  }
}


// Testing Singleton behavior

const loggerA = Logger.getInstance()
const loggerB = Logger.getInstance()

loggerA.log('system started')
loggerB.log('request received')

console.log(loggerA === loggerB)
console.log(loggerA.getLogs().length)
class ConfigManager {
  private static instance: ConfigManager | null = null

  private config: Record<string,string> = {}

  private constructor() {
    this.config = {
      env: 'development',
      version: '1.0.0',
      region: 'ap-south-1',
    }
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager()
    }

    return ConfigManager.instance
  }

  set(key: string, value: string): void {
    this.config[key] = value
  }

  get(key: string): string {
    if (!(key in this.config)) {
      throw new Error(
        `ConfigManager: missing configuration key '${key}'`
      )
    }

    return this.config[key]
  }
}


const config = ConfigManager.getInstance()

config.set(
  'apiUrl',
  'http://localhost:3001'
)

const sameConfig = ConfigManager.getInstance()

console.log(
  sameConfig.get('apiUrl')
)

console.log(
  config === sameConfig
)
/*
Fail Fast Observation:

Returning an empty string for missing configuration hides errors.

Example:
API URL missing → application continues with an invalid value.

Throwing immediately makes the problem visible near its source,
which helps debugging and prevents unexpected failures later.
*/
/*
Testing Problem:

Singleton keeps state globally, so one test can affect another test.

Example:
If one test adds logs, another test starts with those logs already present.

This breaks test isolation.

A possible solution:
Add a reset() method only for testing:

static reset(): void {
  Logger.instance = null
}

Then each test can start with a fresh Singleton state.
*/