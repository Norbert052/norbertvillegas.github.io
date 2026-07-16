const experience = [
  {
    period: "2026 — Actualidad",
    company: "Banco Galicia",
    role: "QA Engineer · Arquetipos 2.0",
    summary:
      "Diseño y ejecución de estrategias de prueba para librerías de arquitectura. Validaciones de caja negra, integración y end-to-end sobre servicios HTTP y procesos Batch.",
    tools: ["Pytest", "OpenShift", "API Testing", "Logs", "Test Strategy"],
  },
  {
    period: "2023 — 2025",
    company: "Provincia NET",
    role: "QA Analyst",
    summary:
      "Análisis funcional, diseño de casos, pruebas regresivas y seguimiento de defectos en productos web multitenant y flujos de negocio críticos.",
    tools: ["Azure DevOps", "SQL", "Postman", "E2E", "Testing funcional"],
  },
];

const projects = [
  {
    number: "01",
    type: "QUALITY ENGINEERING",
    title: "Validación de librerías HTTP y Batch",
    description:
      "Estrategia de pruebas, microservicios de validación, ejecución automatizada y evidencias obtenidas desde logs de OpenShift.",
    outcome: "Caja negra · Integración · E2E",
  },
  {
    number: "02",
    type: "AUTOMATION FRAMEWORK",
    title: "Suite UI + API con CI",
    description:
      "Framework personal con Selenium, Python, Behave y Page Object Model. Incluye reportes, capturas y pipeline de smoke tests en GitHub Actions.",
    outcome: "8 escenarios automatizados · CI activo",
  },
  {
    number: "03",
    type: "FUNCTIONAL QA",
    title: "Plataforma web multitenant",
    description:
      "Cobertura funcional de permisos, importaciones, medios de pago y flujos de negocio, con foco en regresión y trazabilidad de defectos.",
    outcome: "Web · APIs · Datos",
  },
];

const skillGroups = [
  {
    label: "Testing",
    skills: ["Funcional", "Regresión", "Smoke", "E2E", "Integración", "API REST"],
  },
  {
    label: "Automatización",
    skills: ["Selenium", "Playwright", "Cypress", "Pytest", "Behave", "Gherkin"],
  },
  {
    label: "Ecosistema",
    skills: ["Python", "TypeScript", "Postman", "SQL", "OpenShift", "GitHub Actions"],
  },
  {
    label: "Gestión",
    skills: ["Azure DevOps", "Jira", "Test Strategy", "Casos de prueba", "Defectos", "Evidencias"],
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="grid-overlay" aria-hidden="true" />
        <nav className="nav container" aria-label="Navegación principal">
          <a className="wordmark" href="#inicio" aria-label="Inicio">
            NV<span>/QA</span>
          </a>
          <div className="nav-links">
            <a href="#experiencia">Experiencia</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#habilidades">Habilidades</a>
          </div>
          <a className="nav-cta" href="#contacto">
            Contacto <ArrowIcon />
          </a>
        </nav>

        <div className="hero-content container">
          <div className="hero-copy">
            <p className="eyebrow"><span /> QA ENGINEER · MANUAL + AUTOMATION</p>
            <h1>
              Convierto requisitos en
              <span>confianza verificable.</span>
            </h1>
            <p className="hero-intro">
              Soy Norbert Villegas. Hace más de 7 años ayudo a equipos a entregar
              productos confiables combinando análisis funcional, pruebas de APIs
              y automatización con criterio de calidad.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">
                Ver proyectos <ArrowIcon />
              </a>
              <a className="text-link" href="#experiencia">
                Recorrer experiencia <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="quality-console" aria-label="Resumen del enfoque de calidad">
            <div className="console-topbar">
              <div className="console-dots" aria-hidden="true"><i /><i /><i /></div>
              <span>quality_pipeline.yml</span>
              <span className="live"><i /> READY</span>
            </div>
            <div className="console-body">
              <p className="code-comment"># La calidad empieza antes de ejecutar</p>
              <div className="pipeline-row"><span>01</span><b>Analizar</b><em>requisitos + riesgos</em><i>PASS</i></div>
              <div className="pipeline-row"><span>02</span><b>Diseñar</b><em>escenarios + datos</em><i>PASS</i></div>
              <div className="pipeline-row"><span>03</span><b>Validar</b><em>UI + API + logs</em><i>PASS</i></div>
              <div className="pipeline-row active"><span>04</span><b>Automatizar</b><em>feedback continuo</em><i>RUN</i></div>
              <div className="console-result">
                <div><span>COBERTURA</span><strong>Manual + Auto</strong></div>
                <div><span>FOCO</span><strong>Riesgo real</strong></div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-strip">
          <div className="container strip-inner">
            <span>Buenos Aires · Argentina</span>
            <span>7+ años en calidad de software</span>
            <span>Disponible para oportunidades remotas</span>
          </div>
        </div>
      </section>

      <section className="work-section" id="experiencia">
        <div className="container">
          <div className="section-heading">
            <p className="kicker">01 / TRAYECTORIA</p>
            <h2>Experiencia que conecta negocio y tecnología.</h2>
            <p>Entiendo el requerimiento, identifico el riesgo y construyo una cobertura que el equipo puede explicar y mantener.</p>
          </div>

          <div className="experience-grid">
            <div className="timeline">
              {experience.map((item) => (
                <article className="experience-item" key={item.company}>
                  <div className="experience-marker" aria-hidden="true"><i /></div>
                  <p className="period">{item.period}</p>
                  <div className="experience-content">
                    <p className="company">{item.company}</p>
                    <h3>{item.role}</h3>
                    <p>{item.summary}</p>
                    <div className="tag-row">
                      {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="principle-card">
              <p className="kicker">MI PRINCIPIO</p>
              <blockquote>“Automatizar no es programar clics, sino codificar confianza.”</blockquote>
              <div className="principle-line" />
              <p>La herramienta acompaña. El verdadero trabajo está en elegir qué validar, por qué y con qué evidencia.</p>
            </aside>
          </div>

          <div className="projects-heading" id="proyectos">
            <p className="kicker">02 / PROYECTOS SELECCIONADOS</p>
            <h2>Casos donde la calidad se vuelve concreta.</h2>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-title">
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                </div>
                <p className="project-description">{project.description}</p>
                <p className="project-outcome"><i /> {project.outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section" id="habilidades">
        <div className="container">
          <div className="skills-layout">
            <div className="skills-copy">
              <p className="kicker">03 / HERRAMIENTAS Y FORMACIÓN</p>
              <h2>Una base manual sólida. Automatización con propósito.</h2>
              <p>
                Combino pensamiento crítico, documentación clara y herramientas técnicas para acompañar todo el ciclo de calidad.
              </p>
            </div>

            <div className="skills-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <div>
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="learning-grid">
            <article className="certificate featured">
              <div className="certificate-icon" aria-hidden="true">✓</div>
              <div>
                <p>CERTIFICACIÓN · 2026</p>
                <h3>Automatización QA con Selenium y Python</h3>
                <span>UI · API · BDD · CI/CD</span>
              </div>
              <span className="certificate-status">COMPLETADA</span>
            </article>
            <article className="certificate">
              <div className="certificate-icon outlined" aria-hidden="true">↗</div>
              <div>
                <p>FORMACIÓN CONTINUA</p>
                <h3>QA con IA y automatización avanzada</h3>
                <span>Aprendizaje aplicado a proyectos reales</span>
              </div>
              <span className="certificate-status progress">EN CURSO</span>
            </article>
          </div>
        </div>
      </section>

      <footer id="contacto">
        <div className="container footer-main">
          <div>
            <p className="kicker">HABLEMOS DE CALIDAD</p>
            <h2>¿Construimos software que genere confianza?</h2>
          </div>
          <div className="socials" aria-label="Perfiles profesionales">
            <a
              className="social-placeholder"
              href="https://www.linkedin.com/in/norbertvillegas/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <small>Ver perfil</small>
            </a>
            <a
              className="social-placeholder"
              href="https://github.com/NorbertVillegas"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <small>Ver repos</small>
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Norbert Villegas</span>
          <span>QA Engineer · Buenos Aires</span>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
    </main>
  );
}
