function Dashboard() {
  const interns = [
    { id: 1, name: 'Rahul', score: 92, isPresent: true },
    { id: 2, name: 'Priya', score: 78, isPresent: true },
    { id: 3, name: 'Amit', score: 45, isPresent: false },
    { id: 4, name: 'Sneha', score: 95, isPresent: true }
  ]

  return (
    <div>
      <h2>Dashboard</h2>

      {interns.map((i) => (
        <div key={i.id} className="card">
          <h3>{i.name}</h3>

          <p style={{ color: i.score >= 50 ? 'green' : 'red' }}>
            {i.score}
          </p>

          {i.score >= 90 && <p>Top Performer</p>}

          <p>{i.isPresent ? 'Present' : 'Absent'}</p>
        </div>
      ))}

      <h3>
        Showing {interns.length} interns —
        {interns.filter((i) => i.isPresent).length} present
      </h3>
    </div>
  )
}

export default Dashboard