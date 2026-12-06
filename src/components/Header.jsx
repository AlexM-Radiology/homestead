import { Link, NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Homestead home">
        <img className="brand-logo" src="/homestead-logo.png" alt="Homestead" />
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/medical">Medical</NavLink>
        <NavLink to="/agriculture">Agriculture</NavLink>
        <NavLink to="/technology">Technology</NavLink>
      </nav>
      <Link className="header-link" to="/#our-approach">
        Our approach <span aria-hidden="true">↗</span>
      </Link>
    </header>
  )
}

export default Header
