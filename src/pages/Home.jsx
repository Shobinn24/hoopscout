import { Link } from 'react-router-dom'

function Home() {
  const features = [
    { icon: 'Search', title: 'Search Players', desc: 'Find any NBA player by name.', link: '/players' },
    { icon: 'Teams', title: 'Browse Teams', desc: 'Explore all 30 teams by conference.', link: '/teams' },
    { icon: 'Stats', title: 'Player Profiles', desc: 'View height, position, college, and draft info.', link: '/players' },
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Know Your <span className="accent">Game.</span></h1>
          <p className="hero-subtitle">
            Search players, explore teams, and dive into NBA data powered by live stats.
          </p>
          <div className="hero-actions">
            <Link to="/players" className="btn btn-primary">Search Players</Link>
            <Link to="/teams" className="btn btn-secondary">View Teams</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">What You Can Do</h2>
        <div className="features-grid">
          {features.map((f) => (
            <Link to={f.link} key={f.title} className="feature-card">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home