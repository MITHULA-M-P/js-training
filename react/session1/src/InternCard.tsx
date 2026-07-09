function InternCard() {
  const score = 45
  const isPresent = false

  return (
    <div className="card">
      <h2>Amit</h2>

      <p style={{ color: score >= 50 ? 'green' : 'red' }}>
        {score} {score >= 50 ? 'Pass' : 'Fail'}
      </p>

      {score >= 90 && <p>Top Performer</p>}

      {isPresent ? <p>Present</p> : <p>Absent</p>}
    </div>
  )
}

export default InternCard