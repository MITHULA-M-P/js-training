function ScoreCard() {
  const score = 78

  return (
    <div>
      <h2>Priya</h2>

      <p>{score >= 50 ? 'Pass' : 'Fail'}</p>

      <p style={{ color: score >= 50 ? 'green' : 'red' }}>
        {score}
      </p>

      {score >= 90 ? <span>Top Performer</span> : <span>Keep it up!</span>}
    </div>
  )
}

export default ScoreCard