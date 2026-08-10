/*
Combined Pattern

Factory Pattern:
- Creates different report generator objects.

Singleton Pattern:
- Provides one shared Logger instance.

All report generators write logs into the same Logger.
*/


// ==========================
// Singleton Logger
// ==========================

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

    const entry =
      `[${new Date().toISOString()}] ${message}`

    this.logs.push(entry)

    console.log(entry)
  }


  getLogs(): string[] {

    return [...this.logs]
  }


  // Useful for testing
  clear(): void {

    this.logs = []
  }
}



// ==========================
// Factory Interface
// ==========================

interface ReportGenerator {

  generate(
    data: Record<string, unknown>[]
  ): string

}



// ==========================
// Concrete Report Generators
// ==========================


class CSVReportGenerator implements ReportGenerator {


  generate(
    data: Record<string, unknown>[]
  ): string {


    Logger.getInstance().log(
      `CSVReportGenerator: generated report with ${data.length} rows`
    )


    if (data.length === 0) {
      return ''
    }


    const headers =
      Object.keys(data[0])


    const rows =
      data.map(row =>
        headers
          .map(header => row[header])
          .join(',')
      )


    return [
      headers.join(','),
      ...rows
    ].join('\n')
  }
}



class JSONReportGenerator implements ReportGenerator {


  generate(
    data: Record<string, unknown>[]
  ): string {


    Logger.getInstance().log(
      `JSONReportGenerator: generated report with ${data.length} rows`
    )


    return JSON.stringify(
      data,
      null,
      2
    )
  }
}



class HTMLReportGenerator implements ReportGenerator {


  generate(
    data: Record<string, unknown>[]
  ): string {


    Logger.getInstance().log(
      `HTMLReportGenerator: generated report with ${data.length} rows`
    )


    const rows =
      data.map(row => {

        const cells =
          Object.values(row)
            .map(value =>
              `<td>${value}</td>`
            )
            .join('')


        return `<tr>${cells}</tr>`
      })


    return `
<table>
${rows.join('\n')}
</table>
`
  }
}



// ==========================
// Report Factory
// ==========================


function createReportGenerator(
  format: string
): ReportGenerator {


  switch(format.toLowerCase()) {


    case 'csv':
      return new CSVReportGenerator()


    case 'json':
      return new JSONReportGenerator()


    case 'html':
      return new HTMLReportGenerator()


    default:
      throw new Error(
        `createReportGenerator: unknown format '${format}'`
      )
  }
}



// ==========================
// Using Factory + Singleton
// ==========================


const data = [

  {
    name: 'Alice',
    score: 91,
    department: 'Backend'
  },

  {
    name: 'Bob',
    score: 84,
    department: 'Frontend'
  }

]


const csv =
  createReportGenerator('csv')


const json =
  createReportGenerator('json')


const html =
  createReportGenerator('html')



csv.generate(data)

json.generate(data)

html.generate(data)



console.log(
  Logger.getInstance().getLogs()
)



/*
Pattern Recognition Audit

File reviewed:
factory.ts


1. Is there any object created more than once but should be shared?

Possible Singleton:
Yes.

Logger is shared because all report generators should write
to the same log storage.


2. Is there any conditional block that creates different objects
based on a type or string value?

Possible Factory:
Yes.

Report generators are created based on the requested format.


3. Refactored structure:

Factory handles object creation,
while Singleton manages shared logging state.


4. If no pattern applies:

Patterns should only be introduced when they reduce complexity.
Adding patterns without a real problem creates unnecessary abstraction.
*/


/*
Singleton + Factory Relationship:

The factory creates separate report generator objects.

Without Singleton:

Each generator would need a Logger dependency:

new CSVReportGenerator(logger)
new JSONReportGenerator(logger)
new HTMLReportGenerator(logger)

The Logger instance would need to be passed manually.

Singleton provides one shared logging instance accessible
from every generator.
*/
/*
Explore 1:

In multi-threaded languages, two threads may create
two Singleton instances at the same time.

This is solved using techniques like:
- double checked locking
- synchronization

In Node.js:

JavaScript execution is single-threaded for normal code,
so this race condition is less common.

However, worker threads or distributed systems can still
require synchronization.
*/
/*
Explore 2:

Factory function is simpler when creation logic is small.

Factory class is useful when:
- factory needs configuration
- factory maintains state
- multiple creation methods are required

For this project, a function is enough because
object creation is simple.
*/
/*
Explore 3:

Throwing is safer when an unsupported notification channel
is a programming mistake.

Null Object is useful when:
- missing behaviour is acceptable
- application should continue running

Example:
Optional analytics logging can use Null Object.

Critical payments should throw errors.
*/
/*
Explore 4:

Module singleton:

Advantages:
- simpler
- less code
- natural in Node.js


Class Singleton:

Advantages:
- supports object-oriented design
- can implement interfaces
- easier to extend
- can control creation logic


For simple utilities, module singleton is enough.
For complex shared objects, class singleton provides more control.
*/