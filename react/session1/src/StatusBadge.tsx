function StatusBadge() {
  const isAdmin = true
  const hasWarning = false
  const isVerified = true

  const messages = ['Assignment submitted', 'PR created']

  return (
    <div>
      {isAdmin && <p>Admin</p>}

      {hasWarning && <p>Warning</p>}

      {isVerified && <p>Verified</p>}

      {messages.length > 0 && (
        <ul>
          {messages.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default StatusBadge