import { education, experience } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section className="section" id="formacion">
      <div className="section-heading">
        <h2>Formación y experiencia</h2>
      </div>
      <div className="career-grid">
        <div className="career-column">
          <h3>Formación académica</h3>
          <article className="timeline-item">
            <p className="meta">{education.period}</p>
            <h4>{education.degree}</h4>
            <p>{education.institution}</p>
            <p className="muted">{education.focus}</p>
          </article>
        </div>
        <div className="career-column">
          <h3>Experiencia laboral</h3>
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.role}-${item.organization}`}>
              <p className="meta">{item.period}</p>
              <h4>{item.role}</h4>
              <p>{item.organization}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
