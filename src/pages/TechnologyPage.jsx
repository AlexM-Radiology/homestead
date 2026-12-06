import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark.jsx'
import './TechnologyPage.css'

function TechnologyPage() {
  return (
    <main className="pillar-page technology">
      <section className="pillar-hero">
        <p className="eyebrow"><span className="eyebrow-dot" /> 03 / CONNECTION</p>
        <h1>Make useful technology work for everyone.</h1>
        <p className="hero-description">
          Connect people to reliable tools, digital skills, and opportunities that bring the wider world closer.
        </p>
        <Link className="text-link" to="/#our-pillars">
          <span aria-hidden="true">←</span> All pillars
        </Link>
        <div className="pillar-orb" aria-hidden="true">
          <div className="orb-ring" />
          <div className="orb-ring" />
          <div className="orb-core"><BrandMark /></div>
        </div>
        <span className="pillar-page-index">03</span>
      </section>
      <section className="pillar-content">
        <div className="pillar-story">
          <p className="eyebrow">Connection that opens doors</p>
          <h2>Bring the wider world<br /><em>within reach.</em></h2>
        </div>
        <div className="pillar-detail">
          <p>
            Technology should open doors, not create new barriers. Useful connectivity, accessible tools, and digital confidence help people and communities shape their own future.
          </p>
          <h3>Where we focus</h3>
          <ul>
            <li>Reliable connectivity</li>
            <li>Practical digital skills</li>
            <li>Tools built for people</li>
          </ul>
        </div>
      </section>
      <section className="pillar-next">
        <p className="eyebrow">Continue exploring</p>
        <div className="next-links">
          <Link to="/medical"><span>Medical</span><span aria-hidden="true">↗</span></Link>
          <Link to="/agriculture"><span>Agriculture</span><span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  )
}

export default TechnologyPage
