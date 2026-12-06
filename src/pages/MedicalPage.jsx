import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark.jsx'
import './MedicalPage.css'

const CLINICAL_AREAS = [
  {
    code: '01 / PRIMARY CARE',
    title: 'Outpatient & Family Medicine',
    copy: 'Everyday medical consultations, preventive health checkups, and ongoing management for acute and chronic conditions across all ages.',
  },
  {
    code: '02 / DIAGNOSTICS',
    title: 'Medical Imaging & Laboratory',
    copy: 'On-site diagnostic ultrasound, X-ray, and clinical laboratory testing designed to give patients and doctors clear, timely answers.',
  },
  {
    code: '03 / MATERNAL & CHILD',
    title: 'Maternal, Newborn & Pediatric Care',
    copy: 'Antenatal monitoring, postnatal support, childhood immunizations, and growth assessments delivered in a calm, supportive setting.',
  },
  {
    code: '04 / PREVENTION',
    title: 'Wellness & Health Education',
    copy: 'Routine screenings, nutrition counseling, and community health outreach focused on early detection and long-term wellbeing.',
  },
]

const CARE_PRINCIPLES = [
  {
    number: '01',
    title: 'Clear explanations first',
    copy: 'We take time to walk every patient through their findings, options, and next steps in plain language before any procedure or prescription.',
  },
  {
    number: '02',
    title: 'Accurate, timely diagnostics',
    copy: 'Reliable imaging and lab results reduce guesswork, helping families avoid unnecessary treatments and delays in care.',
  },
  {
    number: '03',
    title: 'Rooted in community trust',
    copy: 'Built to serve local families with consistent standards, respectful care, and transparent guidance at every visit.',
  },
]

function MedicalPage() {
  return (
    <main className="pillar-page medical">
      <section className="pillar-hero">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> 01 / HEALTH
        </p>
        <h1>Care that reaches everyone.</h1>
        <p className="hero-description">
          Put prevention, trusted care, and essential health resources within reach of the communities that need them.
        </p>
        <Link className="text-link" to="/#our-pillars">
          <span aria-hidden="true">←</span> All pillars
        </Link>
        <div className="pillar-orb" aria-hidden="true">
          <div className="orb-ring" />
          <div className="orb-ring" />
          <div className="orb-core">
            <BrandMark />
          </div>
        </div>
        <span className="pillar-page-index">01</span>
      </section>

      <section className="pillar-content">
        <div className="pillar-story">
          <p className="eyebrow">Health, rooted in community</p>
          <h2>
            Make room for
            <br />
            <em>healthier lives.</em>
          </h2>
          <aside className="pillar-glance" aria-label="Facility overview">
            <span className="glance-label">AT A GLANCE</span>
            <p>
              Patient-centered outpatient care bringing consultations, lab, and imaging together in one location.
            </p>
            <dl>
              <div>
                <dt>Mon – Fri</dt>
                <dd>8:00 AM – 6:00 PM</dd>
              </div>
              <div>
                <dt>Saturday</dt>
                <dd>9:00 AM – 2:00 PM</dd>
              </div>
              <div>
                <dt>Sunday &amp; Holidays</dt>
                <dd>Closed</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="pillar-detail">
          <p>
            Healthy communities begin with care that is close, consistent, and built around real people. Strong local access, practical prevention, and support for families all help people thrive.
          </p>
          <p>
            Too often, patients travel between multiple locations just to get a consultation, a lab test, and a clear explanation of what comes next. Combining general care with on-site diagnostics helps clinicians evaluate symptoms thoroughly, catch concerns early, and guide patients with confidence.
          </p>

          <h3>Clinical services</h3>
          <div className="medical-service-list">
            {CLINICAL_AREAS.map((area) => (
              <article key={area.code} className="medical-service-item">
                <span className="service-code">{area.code}</span>
                <h4>{area.title}</h4>
                <p>{area.copy}</p>
              </article>
            ))}
          </div>

          <h3>What patients can expect</h3>
          <div className="medical-principles-list">
            {CARE_PRINCIPLES.map((item) => (
              <div key={item.number} className="medical-principle-row">
                <span className="principle-num">{item.number}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.copy}</p>
                </div>
              </div>
            ))}
          </div>

          <h3>Preparing for your visit</h3>
          <p>
            Bring any previous medical notes, test results, or current medications so our team has full context during your visit. For life-threatening emergencies, severe chest pain, or acute trauma, please go immediately to the nearest 24-hour hospital emergency unit.
          </p>
          <ul>
            <li>Community-first care</li>
            <li>Everyday prevention</li>
            <li>Stronger local support</li>
          </ul>
        </div>
      </section>

      <section className="pillar-next">
        <p className="eyebrow">Continue exploring</p>
        <div className="next-links">
          <Link to="/agriculture">
            <span>Agriculture</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/technology">
            <span>Technology</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default MedicalPage