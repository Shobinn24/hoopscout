import { useState, useCallback } from 'react'
import useFetch from '../hooks/useFetch'
import PlayerCard from '../components/PlayerCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { BASE_URL, authHeaders } from '../config'

function Players() {
  const [searchTerm, setSearchTerm] = useState('')
  const [query, setQuery] = useState('')

  const url = query
    ? `${BASE_URL}/players?search=${encodeURIComponent(query)}&per_page=25`
    : null

  const { data, loading, error } = useFetch(url, { headers: authHeaders })
  const players = data?.data || []

  const handleSearch = useCallback((e) => {
    e.preventDefault()
    if (searchTerm.trim()) setQuery(searchTerm.trim())
  }, [searchTerm])

  return (
    <div className="players-page">
      <div className="page-header">
        <h1>Player Search</h1>
        <p>Search for any NBA player by name</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Search players... (e.g. LeBron, Curry)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading && <LoadingSpinner message="Finding players..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && players.length === 0 && (
        <div className="empty-state">
          <p>No players found for that name. Try a different search.</p>
        </div>
      )}

      <div className="players-grid">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  )
}

export default Players