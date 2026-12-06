import { Link } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" to="/">
        <BrandMark />
        <span>Homestead</span>
      </Link>
      <p>Healthier communities. Stronger futures.</p>
      <span className="footer-note">Care · Land · Connection</span>
    </footer>
  )
}

export default Footer
