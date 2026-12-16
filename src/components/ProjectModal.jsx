import { useEffect, useRef, useState } from 'react'
import ToolLogos from './ToolLogos'

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
    </svg>
  )
}

export default function ProjectModal({ project, onClose }) {
  const [slide, setSlide] = useState(0)
  const [pan, setPan] = useState({ x: 50, y: 50 })
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    previousFocus.current = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
      if (event.key === 'Tab') {
        const focusable = [
          ...document.querySelectorAll('.modal-panel button:not(:disabled), .modal-panel a[href]'),
        ]
        const first = focusable[0]
        const last = focusable.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus.current?.focus()
    }
  }, [onClose])

  const image = project.images[slide]
  const move = (step) => {
    setSlide((current) => (current + step + project.images.length) % project.images.length)
    setPan({ x: 50, y: 50 })
  }

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100))
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100))
    setPan({ x, y })
  }

  return (
    <div className="modal-overlay">
      <section
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="modal-close"
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <div className="modal-gallery">
          <div
            className="modal-image"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setPan({ x: 50, y: 50 })}
          >
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              style={{ objectPosition: `${pan.x}% ${pan.y}%` }}
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
            <span className="cover-placeholder">Imagen {slide + 1} del proyecto</span>
          </div>
          <div className="carousel-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Anterior">
              <Arrow direction="left" />
            </button>
            <div className="carousel-dots" aria-label="Seleccionar diapositiva">
              {project.images.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Ir a imagen ${index + 1}`}
                  aria-current={slide === index ? 'true' : undefined}
                  onClick={() => {
                    setSlide(index)
                    setPan({ x: 50, y: 50 })
                  }}
                />
              ))}
            </div>
            <button type="button" onClick={() => move(1)} aria-label="Siguiente">
              <Arrow direction="right" />
            </button>
          </div>
        </div>
        <div className="modal-content">
          <p className="eyebrow">{project.category}</p>
          <h2 id="modal-title">{project.title}</h2>
          <p>{project.description}</p>
          <h3>Tecnologías</h3>
          <ToolLogos tools={project.technologies} />
        </div>
      </section>
    </div>
  )
}
