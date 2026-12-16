export default function AboutSection() {
  return (
    <section className="section about-section" id="sobre-mi">
      <div className="section-heading">
        <h1>Sobre mí</h1>
      </div>
      <div className="about-grid">
        <div className="portrait" role="img" aria-label="Espacio para fotografía de perfil">
          <img src="/perfil.jpg" alt="Christian Emmanuel Bazán Calderón" />
        </div>
        <div className="about-copy">
          <p className="lead">Ingeniero en Sistemas Computacionales</p>
          <p>
            Soy desarrollador de software, con título en Ingeniería en Sistemas Computacionales del TecNM (Tecnológico Nacional de México), con interés y experiencia en el desarrollo web.
          </p>
          <p>
            Me apasiona la tecnología, la lógica y la resolución de problemas. Me gusta analizar desafíos, encontrar soluciones eficientes y transformar ideas en aplicaciones funcionales. Tengo experiencia trabajando con tecnologías como C#, Python, JavaScript y React, así como en el desarrollo de aplicaciones web, APIs y gestión de bases de datos.
          </p>
          <p>
            Me gusta aprender nuevas tecnologías, explorar diferentes enfoques de desarrollo y mejorar continuamente mis habilidades, buscando crear soluciones útiles, bien estructuradas y que ofrezcan una buena experiencia al usuario.
          </p>
        </div>
      </div>
    </section>
  )
}
