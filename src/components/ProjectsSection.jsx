import { useState } from 'react'
import { projects } from '../data/portfolioData'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section projects-section" id="proyectos">
      <div className="section-heading">
        <h2>Proyectos</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
