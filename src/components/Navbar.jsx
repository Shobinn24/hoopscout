import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <span className="brand-icon">HoopScout</span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/players" className={isActive('/players')}>Players</Link>
        <Link to="/teams" className={isActive('/teams')}>Teams</Link>
      </div>
    </nav>
  )
}

export default Navbar