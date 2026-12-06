import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark.jsx'
import './HomePage.css'

function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Building legacy through ethical enterprises
          </p>
          <h1>
            A better future is built <em>close to home.</em>
          </h1>
          <p className="hero-description">
            Homestead brings health, food, and technology together to help every community put down stronger roots.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/#our-approach">
              Discover our approach <span aria-hidden="true">↗</span>
            </Link>
            <a className="text-link" href="#our-pillars">
              Explore the pillars <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>Rooted in place. Looking ahead.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Three pillars supporting a shared future">
          <div className="art-sun" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-center">
            <BrandMark />
            <span>
              STRONGER
              <br />
              TOGETHER
            </span>
          </div>
          <span className="art-label label-health">
            <i /> Health
          </span>
          <span className="art-label label-land">
            <i /> Land
          </span>
          <span className="art-label label-connection">
            <i /> Connection
          </span>
          <span className="art-caption">THREE PILLARS · ONE SHARED FUTURE</span>
        </div>
        <div className="hero-index">
          <span>01</span> — 04
        </div>
      </section>

      <section className="intro-band" id="our-approach">
        <p className="eyebrow">The idea is simple</p>
        <p>
          When people can <strong>live well, grow well, and connect well,</strong>{' '}
          communities have room to shape a future of their own.
        </p>
      </section>

      <section className="pillars-section" id="our-pillars">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A stronger foundation</p>
            <h2>
              Three pillars.
              <br />
              <em>One shared purpose.</em>
            </h2>
          </div>
          <p className="section-aside">
            A practical vision for thriving communities starts with the things
            every community needs to flourish.
          </p>
        </div>
        <div className="pillar-grid">
          <Link className="pillar-card medical" to="/medical">
            <span className="card-number">01 / HEALTH</span>
            <span className="card-arrow" aria-hidden="true">↗</span>
            <span className="card-title">Medical</span>
            <span className="card-copy">
              Put prevention, trusted care, and essential health resources
              within reach of the communities that need them.
            </span>
            <span className="card-more">
              Explore this pillar <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Link className="pillar-card agriculture" to="/agriculture">
            <span className="card-number">02 / FOOD &amp; LAND</span>
            <span className="card-arrow" aria-hidden="true">↗</span>
            <span className="card-title">Agriculture</span>
            <span className="card-copy">
              Invest in resilient local food systems, healthy soil, and the
              knowledge that helps land and livelihoods flourish.
            </span>
            <span className="card-more">
              Explore this pillar <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Link className="pillar-card technology" to="/technology">
            <span className="card-number">03 / CONNECTION</span>
            <span className="card-arrow" aria-hidden="true">↗</span>
            <span className="card-title">Technology</span>
            <span className="card-copy">
              Connect people to reliable tools, digital skills, and
              opportunities that bring the wider world closer.
            </span>
            <span className="card-more">
              Explore this pillar <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="charter-section" id="our-charter" aria-labelledby="charter-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The Operational Manual</p>
            <h2 id="charter-heading">
              Foreword: <em>The Vision.</em>
            </h2>
          </div>
          <p className="section-aside">
            The definitive guide, operational manual, and philosophical cornerstone
            for securing a permanent, self-sufficient foundation.
          </p>
        </div>

        <div className="charter-foreword">
          <article className="foreword-block">
            <span className="charter-tag">00 / FOREWORD</span>
            <h3>The Vision</h3>
            <p>
              This project is born from a fundamental desire: to secure a permanent,
              self-sufficient, and prosperous foundation for our extended family. It
              is a rejection of transient wealth and fleeting success in favor of
              creating a tangible legacy—a homestead that serves as a sanctuary, a
              center of production, and a beacon of shared values for generations to
              come. This book serves as the definitive guide, operational manual,
              and philosophical cornerstone for that endeavor.
            </p>
          </article>

          <article className="foreword-block aim-highlight">
            <span className="charter-tag">CORE MANDATE</span>
            <h3>The Central Aim</h3>
            <p>
              To systematically generate, manage, and correct capital through
              morally sound and sustainable ventures, channeling all proceeds toward
              the acquisition, development, and maintenance of a multi-family
              homestead that ensures autonomy, stability, and prosperity.
            </p>
          </article>
        </div>

        <div className="charter-chapters">
          <article className="chapter-card">
            <header className="chapter-header">
              <span className="chapter-label">CHAPTER 01</span>
              <h3>Foundational Objectives <em>(The “Why” and “What”)</em></h3>
              <p className="chapter-intro">
                These objectives define the core principles and the ultimate physical
                outcome of the project.
              </p>
            </header>
            <ol className="chapter-list">
              <li>
                <strong>To Define and Uphold an Ethical Financial Framework.</strong>
              </li>
              <li>
                To establish a clear code of ethics for all revenue-generation
                activities, prioritizing transparency, honesty, and value creation
                over exploitative or speculative gains.
              </li>
              <li>
                To prioritize businesses and income streams that align with the
                family’s core values, including sustainability, community support,
                and skill development.
              </li>
              <li>
                To implement a system of “financial correction”—a continuous process
                of auditing spending, investing wisely, and divesting from harmful
                or unproductive assets.
              </li>
              <li>
                <strong>To Achieve Complete Financial Readiness for the Homestead.</strong>
              </li>
              <li>
                To accumulate a substantial and dedicated capital fund for the
                outright purchase of suitable land, minimizing debt and interest
                obligations.
              </li>
              <li>
                To secure a separate, robust fund for all development costs:
                construction, infrastructure (water, power, waste management), and
                initial operational costs.
              </li>
              <li>
                To establish a perpetual maintenance and tax fund, ensuring the
                property’s financial sustainability independent of active income.
              </li>
              <li>
                <strong>To Design and Construct a Resilient and Self-Sufficient Homestead.</strong>
              </li>
              <li>
                To acquire a tract of land sufficient for multiple dwelling units,
                large-scale food production, and future expansion.
              </li>
              <li>
                To design and build energy-independent (e.g., solar, geothermal) and
                water-secure (e.g., well, rainwater harvesting) residential and
                operational structures.
              </li>
              <li>
                To integrate agricultural systems (gardens, orchards, livestock)
                that significantly contribute to the family’s food security and
                potential surplus for trade.
              </li>
            </ol>
          </article>

          <article className="chapter-card">
            <header className="chapter-header">
              <span className="chapter-label">CHAPTER 02</span>
              <h3>Strategic Objectives <em>(The “How”)</em></h3>
              <p className="chapter-intro">
                These objectives outline the actionable plan for generating and
                managing the required capital.
              </p>
            </header>
            <ol className="chapter-list">
              <li>
                <strong>To Diversify Revenue Streams Through Skill-Based and Asset-Based Ventures.</strong>
              </li>
              <li>
                To identify and monetize the collective skills of the family unit
                (e.g., digital services, skilled trades, craft production,
                consulting).
              </li>
              <li>
                To launch and scale at least one primary business with high growth
                potential and a clear value proposition.
              </li>
              <li>
                To develop passive and semi-passive income streams (e.g., rental
                properties, dividend investments, digital products) to create
                financial stability without constant active labor.
              </li>
              <li>
                <strong>To Implement a Rigorous System of Capital Management and Allocation.</strong>
              </li>
              <li>
                To create a project-specific financial governance model with clear
                roles, responsibilities, and accountability measures for all
                contributing members.
              </li>
              <li>
                To mandate a high savings and investment rate (e.g., 50%+ of all
                project-related profits), automatically funneling capital into the
                designated homestead funds.
              </li>
              <li>
                To employ conservative and proven investment strategies to protect
                and grow the capital fund during the accumulation phase.
              </li>
              <li>
                <strong>To Foster the Necessary Mindset and Capabilities Within the Family Unit.</strong>
              </li>
              <li>
                To develop financial literacy and business acumen in all adult
                members, ensuring unified understanding and commitment.
              </li>
              <li>
                To cultivate the practical skills required for homestead life before
                moving (e.g., gardening, animal husbandry, basic construction,
                repair work).
              </li>
              <li>
                To build a family culture of discipline, delayed gratification,
                mutual support, and shared purpose centered on the ultimate goal.
              </li>
            </ol>
          </article>

          <article className="chapter-card">
            <header className="chapter-header">
              <span className="chapter-label">CHAPTER 03</span>
              <h3>Legacy Objectives <em>(The “What Comes After”)</em></h3>
              <p className="chapter-intro">
                These objectives look beyond construction to the long-term purpose of
                the homestead.
              </p>
            </header>
            <ol className="chapter-list">
              <li>
                <strong>To Establish a Governance Model for Multi-Generational Stewardship.</strong>
              </li>
              <li>
                To draft a family constitution or compact that outlines rights,
                responsibilities, and conflict-resolution mechanisms for
                co-habitation and shared asset management.
              </li>
              <li>
                To create a legal structure (e.g., Trust, LLC) to hold the property,
                ensuring its preservation and preventing fragmentation across future
                generations.
              </li>
              <li>
                <strong>To Transition the Homestead into a Center for Sustained Legacy Wealth.</strong>
              </li>
              <li>
                To leverage the homestead’s output for continued income (e.g.,
                selling organic produce, value-added products, hosting educational
                workshops).
              </li>
              <li>
                To use the stability of the homestead as a platform to launch
                further family-led ethical enterprises, creating a virtuous cycle of
                wealth creation and reinvestment.
              </li>
              <li>
                To document the entire process—failures and successes—as a living
                manual to educate and inspire future generations to build upon this
                foundation.
              </li>
            </ol>
          </article>
        </div>

        <footer className="charter-conclusion">
          <div className="conclusion-inner">
            <span className="charter-tag">CONCLUSION</span>
            <h3>A Lasting, Purposeful Legacy</h3>
            <p>
              By adhering to these aims and objectives, this project will move
              beyond a simple dream of land ownership. It will become a
              transformative journey that forges a stronger family, builds ethical
              wealth, and culminates in the creation of a lasting, purposeful
              legacy.
            </p>
          </div>
        </footer>
      </section>
    </main>
  )
}

export default HomePage