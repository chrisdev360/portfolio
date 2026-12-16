import ToolLogos from './ToolLogos'

export default function ProjectCard({ project, onOpen }) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={onOpen}
      aria-label={`Ver detalles de ${project.title}`}
    >
      <div className="project-cover">
        <img
          src={project.cover}
          alt={`Portada de ${project.title}`}
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <span className="cover-placeholder">Vista del proyecto</span>
        <span className="cover-index">{project.category}</span>
      </div>
      <div className="project-card-body">
        <div className="project-title-row">
          <h3>{project.title}</h3>
        </div>
        <p>{project.summary}</p>
        <ToolLogos tools={project.technologies} />
      </div>
    </button>
  )
}
