function SkillList() {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'React'
  ]

  return (
    <div>
      <h3>Skills</h3>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <p>Total {skills.length}</p>
    </div>
  )
}

export default SkillList