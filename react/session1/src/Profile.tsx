function Profile() {
  const name = 'Rahul'
  const role = 'Intern'
  const score = 92
  const joinDate = '2026-06-30'

  const avatarUrl = 'https://i.pravatar.cc/100'
  const altText = `Avatar of ${name}`

  return (
    <div>
      <img src={avatarUrl} alt={altText} width={100} />

      <h2>{name}</h2>

      <p>{role}</p>

      <p>{score}</p>

      <p>{name.toUpperCase()}</p>

      <p>{score * 2}</p>

      <p>{new Date(joinDate).toDateString()}</p>
    </div>
  )
}

export default Profile