function TeamCard({ team }) {
  const { full_name, abbreviation, city, conference, division } = team
  const confColor = conference === 'East' ? '#c8102e' : '#1d428a'

  return (
    <div className="team-card">
      <div className="team-abbrev" style={{ backgroundColor: confColor }}>
        {abbreviation}
      </div>
      <div className="team-info">
        <h3 className="team-name">{full_name}</h3>
        <p className="team-location">{city}</p>
        <div className="team-meta">
          <span className="badge">{conference}ern Conference</span>
          <span className="badge division-badge">{division}</span>
        </div>
      </div>
    </div>
  )
}

export default TeamCard