import { Link } from 'react-router-dom'

function PlayerCard({ player }) {
  const { id, first_name, last_name, position, height, weight, team } = player

  return (
    <Link to={`/players/${id}`} className="player-card">
      <div className="player-avatar">
        {first_name[0]}{last_name[0]}
      </div>
      <div className="player-info">
        <h3 className="player-name">{first_name} {last_name}</h3>
        <div className="player-meta">
          {position && <span className="badge position-badge">{position}</span>}
          {team && <span className="badge team-badge">{team.abbreviation}</span>}
        </div>
        <div className="player-details">
          {height && <span>{height}</span>}
          {weight && <span>{weight} lbs</span>}
        </div>
      </div>
      <span className="card-arrow">to</span>
    </Link>
  )
}

export default PlayerCard