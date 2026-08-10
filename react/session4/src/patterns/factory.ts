interface ReportGenerator {
  generate(data: Record<string, unknown>[]): string
}


class CSVReportGenerator implements ReportGenerator {

  generate(
    data: Record<string, unknown>[]
  ): string {

    if (data.length === 0) {
      return ''
    }

    const headers = Object.keys(data[0])

    const rows = data.map(row =>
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

    const rows = data.map(row => {

      const cells = Object.values(row)
        .map(value => `<td>${value}</td>`)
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
        `createReportGenerator: unknown format '${format}', expected one of: csv, json, html`
      )
  }
}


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


const csv = createReportGenerator('csv')
const json = createReportGenerator('json')
const html = createReportGenerator('html')


console.log(csv.generate(data))
console.log(json.generate(data))
console.log(html.generate(data))


/*
Factory Pattern Benefit:

The caller only knows the ReportGenerator interface and factory function.

Without a factory:

if(format === 'csv'){
  new CSVReportGenerator()
}
else if(format === 'json'){
  new JSONReportGenerator()
}
else if(format === 'html'){
  new HTMLReportGenerator()
}

The caller becomes tightly coupled with every concrete class.

Factory keeps object creation in one place.
*/



// ===============================
// Notification Factory
// ===============================


interface Notifier {
  send(
    recipient: string,
    message: string
  ): void
}


class EmailNotifier implements Notifier {

  send(
    recipient: string,
    message: string
  ): void {

    console.log(
      `[Email] To: ${recipient} — ${message}`
    )
  }
}


class SMSNotifier implements Notifier {

  send(
    recipient: string,
    message: string
  ): void {

    console.log(
      `[SMS] To: ${recipient} — ${message}`
    )
  }
}


class PushNotifier implements Notifier {

  send(
    recipient: string,
    message: string
  ): void {

    console.log(
      `[Push] To: ${recipient} — ${message}`
    )
  }
}


class SlackNotifier implements Notifier {

  send(
    recipient: string,
    message: string
  ): void {

    console.log(
      `[Slack] To: ${recipient} — ${message}`
    )
  }
}


// Factory comes AFTER all notifier classes

function createNotifier(
  channel: string
): Notifier {

  switch(channel.toLowerCase()) {

    case 'email':
      return new EmailNotifier()

    case 'sms':
      return new SMSNotifier()

    case 'push':
      return new PushNotifier()

    case 'slack':
      return new SlackNotifier()

    default:
      throw new Error(
        `createNotifier: unknown channel '${channel}', expected: email, sms, push, slack`
      )
  }
}


const channels = [
  'email',
  'sms',
  'push',
  'slack'
]


for (const channel of channels) {

  const notifier = createNotifier(channel)

  notifier.send(
    'user@example.com',
    'Your order has been confirmed.'
  )
}


/*
Interface Role:

The send() method is identical for all notification types.

The caller does not care whether the implementation is
Email, SMS, Push, or Slack.

The interface allows different objects to be used
interchangeably.
*/


/*
Factory Extension:

Adding Slack required:
- Creating one new class
- Adding one case in the factory
- Adding one item in the channel list

Existing notifier implementations did not need modification.

This shows Factory supports extension without changing
existing code.
*/