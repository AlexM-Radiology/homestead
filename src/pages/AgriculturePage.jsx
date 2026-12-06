import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark.jsx'
import './AgriculturePage.css'

function AgriculturePage() { 
  return (
    <main className="pillar-page agriculture">
      <section className="pillar-hero">
        <p className="eyebrow"><span className="eyebrow-dot" /> 02 / FOOD &amp; LAND</p>
        <h1>Grow more of what sustains us.</h1>
        <p className="hero-description">
          Invest in resilient local food systems, healthy soil, and the
          knowledge that helps land and livelihoods flourish.
        </p>
        <Link className="text-link" to="/#our-pillars">
          <span aria-hidden="true">←</span> All pillars
        </Link>
        <div className="pillar-orb" aria-hidden="true">
          <div className="orb-ring" />
          <div className="orb-ring" />
          <div className="orb-core"><BrandMark /></div>
        </div>
        <span className="pillar-page-index">02</span>
      </section>
      <section className="pillar-content">
        <div className="pillar-story">
          <p className="eyebrow">Food, land, and livelihoods</p>
          <h2>Care for the land.<br /><em>Grow our future.</em></h2>
        </div>
        <div className="pillar-detail">
          <p>
            Food security is rooted in the places and people who grow our food. Practical stewardship and stronger local supply help healthy land sustain communities for generations.
          </p>
          <h3>Where we focus</h3>
          <ul>
            <li>Healthy soil and stewardship</li>
            <li>Resilient local food</li>
            <li>Knowledge that grows</li>
          </ul>
        </div>
      </section>
      <section className="pillar-next">
        <p className="eyebrow">Continue exploring</p>
        <div className="next-links">
          <Link to="/medical"><span>Medical</span><span aria-hidden="true">↗</span></Link>
          <Link to="/technology"><span>Technology</span><span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  )
}

export default AgriculturePage
