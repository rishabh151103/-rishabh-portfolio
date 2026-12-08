
const skillLayers = [
  {
    number: "02",
    title: "Core Intelligence",
    subtitle: "FOUNDATIONS / DATA / MODELING",
    description:
      "The foundations I use to work with data, develop machine learning models and build predictive systems.",
    color: "cyan",
    skills: [
      "Python",
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
    ],
    flowLabel: "CORE COMPUTATION",
    flow: ["DATA", "FEATURES", "MODELS", "EVALUATION"],
  },
  {
    number: "03",
    title: "Applied AI Engineering",
    subtitle: "LLMs / ORCHESTRATION / BACKEND",
    description:
      "The technologies and concepts in my current toolkit for building LLM-powered applications and AI systems.",
    color: "violet",
    skills: [
      "LLM Engineering",
      "Retrieval Augmented Generation",
      "LangGraph",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Ollama",
    ],
    flowLabel: "SYSTEM PIPELINE",
    flow: ["LLMs", "RETRIEVAL", "ORCHESTRATION", "APIs"],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        {/* Section heading */}
        <header className="skills-heading">

          <div className="skills-heading-main">
            <div className="skills-kicker">
              <span>02 — 03</span>
              <span className="skills-kicker-line"></span>
              HIDDEN LAYERS / SKILL ARCHITECTURE
            </div>

            <h2 className="skills-title">
              From data to
              <span> intelligent systems.</span>
            </h2>

            <p className="skills-introduction">
              The programming languages, machine learning
              foundations and AI engineering technologies
              that make up my current technical toolkit.
            </p>
          </div>

          <div className="skills-status">
            <span className="skills-status-dot"></span>
            NEURAL COMPUTATION / ACTIVE
          </div>

        </header>

        {/* Layer 02 and Layer 03 */}
        <div className="skills-grid">

          {skillLayers.map((layer) => (
            <article
              key={layer.number}
              className={`skill-layer-card skill-${layer.color}`}
            >

              {/* Layer heading */}
              <div className="skill-layer-header">

                <div className="skill-layer-number">
                  {layer.number}
                </div>

                <div className="skill-layer-details">
                  <span>{layer.subtitle}</span>
                  <h3>{layer.title}</h3>
                </div>

                <span className="skill-node-count">
                  {String(layer.skills.length).padStart(2, "0")} NODES
                </span>

              </div>

              <p className="skill-layer-description">
                {layer.description}
              </p>

              {/* Individual skill nodes */}
              <div className="skill-node-list">

                {layer.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="skill-node"
                  >

                    <span className="skill-node-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="skill-node-dot"></span>

                    <span className="skill-node-name">
                      {skill}
                    </span>

                    <span className="skill-node-arrow">
                      →
                    </span>

                  </div>
                ))}

              </div>

              {/* Conceptual computation flow */}
              <div className="skill-layer-process">

                <span className="skill-process-label">
                  {layer.flowLabel}
                </span>

                <div className="skill-process-flow">

                  {layer.flow.map((step, index) => (
                    <span key={step}>
                      {step}

                      {index < layer.flow.length - 1 && (
                        <i>→</i>
                      )}
                    </span>
                  ))}

                </div>

              </div>

              {/* Footer */}
              <div className="skill-layer-footer">
                <span>LAYER {layer.number}</span>
                <span>
                  {layer.skills.length} COMPUTATIONAL NODES
                </span>
              </div>

            </article>
          ))}

        </div>

        {/* Technical readout */}
        <div className="skills-bottom">

          <div className="skills-bottom-copy">
            <span className="skills-bottom-dot"></span>

            <p>
              CURRENT TECHNICAL TOOLKIT
              <span> / </span>
              PROJECT-ORIENTED LEARNING
            </p>
          </div>

          <div className="skills-bottom-right">
            02 LAYERS / 12 SKILLS / CONNECTED SYSTEMS
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;

