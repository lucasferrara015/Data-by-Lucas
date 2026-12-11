import './App.css'

const projects = [
  {
    number: '01',
    category: 'SECTORES PRODUCTIVOS',
    title: 'Proyectos mineros metalíferos y de litio en Argentina',
    description:
      'Análisis geográfico y limpieza de datos sobre la cartera de 235 proyectos mineros metalíferos y de litio en Argentina. Visualización interactiva mediante un mapa de símbolos (Symbol map) publicado en Datawrapper.',
    tools: 'Python · Datawrapper',
    status: 'PROYECTO DESARROLLADO',
    repository:
      'https://github.com/lucasferrara015/Portfolio-Periodismo-de-Datos/tree/main/Proyectos%20Mineros%20Metal%C3%ADferos%20y%20de%20Litio%20en%20Argentina%20(SIACAM)',
    visualization: {
      platform: 'datawrapper',
      id: '5ZcL8',
    },
  },
  {
    number: '02',
    category: 'CRECIMIENTO ECONÓMICO',
    title: 'Evolución del PIB per cápita por provincia (1895–2023)',
    description:
      'Análisis periodístico y visualización de las asimetrías económicas regionales y la trayectoria histórica del PIB per cápita en las 24 jurisdicciones argentinas, expresado en pesos constantes de 2004.',
    tools: 'Python · Data Analysis · Data Visualization',
    status: 'PROYECTO DESARROLLADO',
    repository:
      'https://github.com/lucasferrara015/Portfolio-Periodismo-de-Datos/tree/main/Evoluci%C3%B3n_del_PIB_per_c%C3%A1pita%2C_provincias',
    visualization: {
      platform: 'flourish',
      id: '31149784',
    },
  },
  {
    number: '03',
    category: 'INFLACIÓN',
    title: 'La evolución de la inflación en Argentina (2025–2026)',
    description:
      'Proyecto de periodismo de datos centrado en la extracción, auditoría y visualización de la evolución mensual e interanual del Índice de Precios al Consumidor (IPC) a nivel nacional, utilizando datos públicos.',
    tools: 'Python · API · Data Analysis',
    status: 'PROYECTO DESARROLLADO',
    repository:
      'https://github.com/lucasferrara015/Portfolio-Periodismo-de-Datos/tree/main/An%C3%A1lisis%20de%20la%20evoluci%C3%B3n%20de%20la%20Inflaci%C3%B3n%202025%20-%202026',
    visualization: {
      platform: 'flourish',
      id: '30636592',
    },
  },
]

function ProjectVisualization({
  platform,
  id,
}: {
  platform: string
  id: string
}) {
  if (platform === 'datawrapper') {
    return (
      <div className="visualization-container">
        <iframe
          title="Visualización de Datawrapper"
          src={`https://datawrapper.dwcdn.net/${id}/`}
          loading="lazy"
          style={{ width: '100%', height: '650px', border: 0 }}
        />
      </div>
    )
  }

  if (platform === 'flourish') {
    return (
      <div className="visualization-container">
        <iframe
          title="Visualización de Flourish"
          src={`https://flo.uri.sh/visualisation/${id}/embed`}
          loading="lazy"
          style={{ width: '100%', height: '600px', border: 0 }}
          allowFullScreen
        />
      </div>
    )
  }

  return null
}

const methodology = [
  {
    number: '01',
    title: 'Recolección',
    description: 'Acceso a datos públicos, APIs y fuentes digitales.',
  },
  {
    number: '02',
    title: 'Procesamiento',
    description: 'Limpieza, normalización y control de calidad.',
  },
  {
    number: '03',
    title: 'Análisis',
    description: 'Exploración de variables, tendencias y patrones.',
  },
  {
    number: '04',
    title: 'Verificación',
    description: 'Contraste de fuentes y contextualización.',
  },
  {
    number: '05',
    title: 'Narrativa',
    description: 'Transformación de hallazgos en historias visuales.',
  },
]

function App() {
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#inicio">
          DATA<span> by Lucas.</span>
        </a>

        <nav>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#metodologia">Metodología</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a className="nav-cta" href="#proyectos">
          Explorar trabajos ↗
        </a>
      </header>

      <section className="hero-section" id="inicio">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            COMUNICACIÓN · DATOS · INVESTIGACIÓN
          </div>

          <h1>
            Los datos también
            <br />
            cuentan <span>historias.</span>
          </h1>

          <p className="hero-description">
            Soy Lucas Ferrara, comunicador social orientado al análisis de
            datos, la investigación digital y la visualización de información.
            Los datos son el comienzo para entender la realidad.
          </p>

          <div className="hero-actions">
            <a href="#proyectos" className="button-primary">
              Explorar proyectos <span>↗</span>
            </a>
            <a href="#sobre-mi" className="button-primary">
              Conocer mi perfil
            </a>
          </div>

          <div className="hero-caption">
            <span>01 / PORTFOLIO PERSONAL</span>
            <span>MENDOZA, ARGENTINA · 2026</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label">LUCAS FERRARA / PROFILE</div>

          <div className="portrait-frame">
            <img
              src="/images/lucas-ferrara.png"
              alt="Retrato profesional"
              className="profile-photo"
            />

            <div className="portrait-overlay">
              <span>COMMUNICATION</span>
              <span>DATA ANALYSIS</span>
              <span>DATA STORYTELLING</span>
            </div>
          </div>

          <div className="visual-index">LF — 001 / MENDOZA</div>
        </div>
      </section>

      <section className="ticker">
        <div>
          SQL <span>✳</span> PYTHON <span>✳</span> DATA STORYTELLING
          <span>✳</span> VISUALIZACIÓN <span>✳</span> INVESTIGACIÓN DIGITAL
          <span>✳</span> ANALYTICS
        </div>
      </section>

      <section className="about-section section" id="sobre-mi">
        <div className="section-heading">
          <span className="section-number">01 — PERFIL</span>
          <span className="section-tag">ACERCA DE MÍ</span>
        </div>

        <div className="about-grid">
          <h2>
            Una mirada
            <br />
            <span>comunicacional.</span>
            <br />
            Una mentalidad
            <br />
            analítica.
          </h2>

          <div className="about-copy">
            <p>
              Soy Licenciado en Comunicación Social por la Universidad
              Nacional de Cuyo. Mi formación en medios y comunicación
              constituye el punto de partida de una trayectoria orientada
              hacia los datos y las tecnologías digitales.
            </p>
            <p>
              Integro herramientas de análisis, programación y visualización
              para investigar fenómenos, transformar bases de datos complejas
              en historias claras, rigurosas y de alto impacto visual.
            </p>
            <p>
              Me interesa especialmente el cruce entre periodismo, análisis
              de datos y nuevas narrativas digitales.
            </p>
          </div>
        </div>
      </section>

      <section className="method-section section" id="metodologia">
        <div className="section-heading">
          <span className="section-number">02 — PROCESO</span>
          <span className="section-tag">METODOLOGÍA DE TRABAJO</span>
        </div>

        <div className="method-intro">
          <h2>Del dato a la historia.</h2>
          <p>
            Una metodología que combina rigor analítico, verificación y
            comunicación clara.
          </p>
        </div>

        <div className="method-grid">
          {methodology.map((item) => (
            <article className="method-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

       <div className="methodology-foundations">
  <h3>Fundamentos metodológicos</h3>

  <p>
    Esta metodología sintetiza mi formación en{' '}
    <strong>Comunicación Social (UNCUYO)</strong>, las herramientas y
    métodos del{' '}
    <strong>Google Data Analytics Professional Certificate</strong> y
    el enfoque visual de <strong>Storytelling with Data</strong>,
    de Cole Nussbaumer Knaflic.
  </p>

          <p>
            Integra herramientas de análisis y procesamiento de datos con
            principios de visualización, construcción narrativa y comunicación
            clara. La formación periodística aporta el enfoque en la
            investigación, el contraste de fuentes y la contextualización de
            los hallazgos.
          </p>

          <p>
            El objetivo es ir más allá de presentar cifras: comprender los
            datos, verificar qué muestran y transformarlos en información
            significativa para la audiencia.
          </p>
        </div>
      </section>

      <section className="projects-section section" id="proyectos">
        <div className="section-heading">
          <span className="section-number">03 — INVESTIGACIONES</span>
          <span className="section-tag">DATALABS / PORTFOLIO</span>
        </div>

        <div className="projects-intro">
          <h2>Proyectos seleccionados.</h2>
          <p>
            Experiencias prácticas que conectan comunicación, tecnología y
            análisis de información.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / 03</span>
                <span>↗</span>
              </div>

              <span className="project-category">{project.category}</span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-bottom">
                <span>{project.tools}</span>
                <small>{project.status}</small>
              </div>

              <ProjectVisualization
                platform={project.visualization.platform}
                id={project.visualization.id}
              />

              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Ver proyecto en GitHub ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      

<section className="contact-section section" id="contacto">
  <div className="section-heading">
    <span className="section-number">04 — CONTACTO</span>
    <span className="section-tag">CONECTEMOS</span>
  </div>

  <div className="contact-content">
    {/* 1. Frase principal */}
    <h2 className="contact-title">
      Las buenas historias
      <br />
      <span>empiezan con preguntas.</span>
    </h2>

    {/* 2. Atribución */}
    <p className="contact-attribution">
      Una reflexión inspirada en los principios de{" "}
      <strong>Storytelling with Data</strong>, de Cole Nussbaumer Knaflic.
    </p>

    {/* 3. Mensaje profesional */}
    <p className="contact-message">
      <strong>
        Abierto a oportunidades profesionales, proyectos de investigación
        y colaboraciones vinculadas con datos y comunicación.
      </strong>
    </p>

    {/* 4. Enlaces */}
    <div className="contact-links">
      <a
        href="https://github.com/lucasferrara015"
        target="_blank"
        rel="noreferrer"
        className="button-primary"
      >
        GitHub <span>↗</span>
      </a>

      <a
        href="mailto:luca015ferrara@gmail.com"
        className="button-primary"
      >
        Email <span>↗</span>
      </a>

      <a
        href="https://www.linkedin.com/in/lucasferrara-data-comunicacion/"
        target="_blank"
        rel="noreferrer"
        className="button-primary"
      >
        LinkedIn <span>↗</span>
      </a>
        </div>
  </div>
</section>

</main>
  )
}

export default App