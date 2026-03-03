import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import TeamCard from '../components/TeamCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { BASE_URL, authHeaders } from '../config'

function Teams() {
  const [conference, setConference] = useState('All')

  const { data, loading, error } = useFetch(
    `${BASE_URL}/teams?per_page=30`,
    { headers: authHeaders }
  )

  const allTeams = data?.data || []
  const filteredTeams = conference === 'All'
    ? allTeams
    : allTeams.filter((t) => t.conference === conference)

  return (
    <div className="teams-page">
      <div className="page-header">
        <h1>NBA Teams</h1>
        <p>All 30 teams across the Eastern and Western conferences</p>
      </div>

      <div className="filter-bar">
        {['All', 'East', 'West'].map((conf) => (
          <button
            key={conf}
            className={`filter-btn ${conference === conf ? 'active' : ''}`}
            onClick={() => setConference(conf)}
          >
            {conf === 'All' ? 'All Teams' : `${conf}ern Conference`}
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner message="Loading teams..." />}
      {error && <ErrorMessage message={error} />}

      <div className="teams-grid">
        {filteredTeams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  )
}

export default Teams