function TsxRules() {
  return (
    <div>
      <input type="text" /> {/* self closing */}
      <p className="highlight">Styled paragraph</p> {/* class -> className */}
      <label htmlFor="email">Email</label> {/* for -> htmlFor */}
      <input id="email" type="email" />
      <p style={{ color: 'red', fontSize: '16px' }}>
        Red text
      </p>
      {/* React comment */}
    </div>
  )
}

export default TsxRules