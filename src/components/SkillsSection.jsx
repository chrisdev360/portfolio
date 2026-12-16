import { skills } from '../data/portfolioData'
import { ToolLogo } from './ToolLogos'

export default function SkillsSection() {
  return (
    <section className="section skills-section" id="habilidades">
      <div className="section-heading">
        <h2>Tecnologías</h2>
      </div>
      <div className="skills-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.focus}</p>
            <ToolLogo name={skill.name} />
          </article>
        ))}
      </div>
    </section>
  )
}
