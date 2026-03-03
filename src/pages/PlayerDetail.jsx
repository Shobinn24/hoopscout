import { useParams, Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { BASE_URL, authHeaders } from '../config'

function PlayerDetail() {
  const { id } = useParams()

  const { data, loading, error } = useFetch(
    `${BASE_URL}/players/${id}`,
    { headers: authHeaders }
  )

  const player = data?.data

  if (loading) return <LoadingSpinner message="Loading player..." />
  if (error) return <ErrorMessage message={error} />
  if (!player) return null

  const { first_name, last_name, position, height, weight, jersey_number, college, country, draft_year, draft_round, draft_number, team } = player

  const stats = [
    { label: 'Position', value: position || 'N/A' },
    { label: 'Height', value: height || 'N/A' },
    { label: 'Weight', value: weight ? `${weight} lbs` : 'N/A' },
    { label: 'Jersey', value: jersey_number ? `#${jersey_number}` : 'N/A' },
    { label: 'College', value: college || 'N/A' },
    { label: 'Country', value: country || 'N/A' },
    { label: 'Draft Year', value: draft_year || 'N/A' },
    { label: 'Draft Round', value: draft_round || 'N/A' },
    { label: 'Draft Pick', value: draft_number || 'N/A' },
  ]

  return (
    <div className="player-detail-page">
      <Link to="/players" className="back-link">Back to Players</Link>

      <div className="detail-header">
        <div className="detail-avatar">
          {first_name[0]}{last_name[0]}
        </div>
        <div className="detail-title">
          <h1>{first_name} {last_name}</h1>
          {team && (
            <p className="detail-team">
              {team.full_name}
              <span className="badge team-badge">{team.abbreviation}</span>
            </p>
          )}
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(({ label, value }) => (
          <div key={label} className="stat-card">
            <span className="stat-label">{label}</span>
            <span className="stat-value">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlayerDetail