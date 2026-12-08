
import { useState } from "react";
import {
  ArrowUpRight,
  X,
  Cpu,
  ScanEye,
  FlaskConical,
} from "lucide-react";

import "../styles/Projects.css";

const projects = [
  {
    id: "01",
    key: "bizscope",
    name: "BizScopeAI",
    category: "AI BUSINESS INVESTIGATION SYSTEM",
    type: "AI SYSTEMS",
    description:
      "An AI-powered business investigation and decision-support application designed to turn business questions into structured business diagnoses.",
    overview:
      "Built around a local LLM workflow, BizScopeAI combines a Streamlit interface, FastAPI backend and Pydantic validation. It uses Ollama to run language models locally and generate structured business-oriented responses.",
    contribution:
      "Designed the application architecture connecting user interaction, local language models, backend services and structured outputs.",
    technologies: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Pydantic",
      "Ollama",
      "Gemma 3",
      "Llama 3.2",
      "Qwen3",
    ],
    github: "https://github.com/rishabh151103/BizScopeAI",
    color: "cyan",
    icon: Cpu,
  },
  {
    id: "02",
    key: "yolo",
    name: "YOLO Vehicle Detection",
    category: "COMPUTER VISION & TRAFFIC SIMULATION",
    type: "DEEP LEARNING",
    description:
      "A vehicle detection project using YOLOv8 to identify vehicles in traffic imagery and support intelligent traffic monitoring.",
    overview:
      "The project uses the MIO-TCD dataset for vehicle detection, with OpenCV for computer vision processing. SUMO and TraCI were used to explore traffic simulation and connect vehicle detection with simulated traffic environments.",
    contribution:
      "Worked on a group project involving object detection, image processing and traffic simulation.",
    technologies: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "MIO-TCD",
      "SUMO",
      "TraCI",
    ],
    github: "https://github.com/rishabh151103/Rishabh_15ML",
    color: "violet",
    icon: ScanEye,
  },
  {
    id: "03",
    key: "wine",
    name: "Wine Quality Predictor",
    category: "PREDICTIVE MACHINE LEARNING",
    type: "CLASSICAL ML",
    description:
      "A predictive machine learning project that estimates wine quality using physicochemical characteristics.",
    overview:
      "The project involved data preprocessing, model experimentation and evaluation. Random Forest and XGBoost were explored, while SMOTE addressed class imbalance and GridSearchCV was used for hyperparameter tuning.",
    contribution:
      "Developed a comparative modeling workflow focused on preprocessing, class balancing, model selection and hyperparameter optimization.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
      "SMOTE",
      "GridSearchCV",
    ],
    github: "https://github.com/rishabh151103/WineQualityPredictor-",
    color: "green",
    icon: FlaskConical,
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* SECTION HEADING */}
        <header className="projects-heading">
          <div className="projects-eyebrow">
            <span className="project-status-dot"></span>
            <span>04 / PROJECT LAYER</span>
            <span className="project-eyebrow-line"></span>
            <span>IMPLEMENTATION / OUTPUT</span>
          </div>

          <h2>
            Built, tested,
            <span> and brought to life.</span>
          </h2>

          <p>
            Explore selected projects where machine learning,
            computer vision and applied AI engineering
            come together.
          </p>
        </header>

        {/* THREE PROJECT NEURONS */}
        <div className="project-neuron-stage">
          <div className="project-connection-line"></div>

          {projects.map((project) => {
            const Icon = project.icon;

            const active =
              selectedProject?.key === project.key;

            return (
              <button
                key={project.key}
                type="button"
                className={`project-neuron project-neuron-${project.color} ${
                  active ? "selected" : ""
                }`}
                onClick={() => setSelectedProject(project)}
                aria-pressed={active}
                aria-label={`Open ${project.name} project`}
              >
                <span className="project-neuron-number">
                  NODE {project.id}
                </span>

                <span className="project-neuron-core">
                  <span className="project-neuron-inner">
                    <Icon size={29} strokeWidth={1.5} />
                  </span>
                </span>

                <span className="project-neuron-name">
                  {project.name}
                </span>

                <span className="project-neuron-category">
                  {project.type}
                </span>

                <span className="project-neuron-select">
                  {active ? "SELECTED" : "CLICK TO EXPLORE"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="project-selection-hint">
          <span className="project-hint-line"></span>
          SELECT A PROJECT NEURON TO INSPECT ITS OUTPUT
          <span className="project-hint-line"></span>
        </div>

        {/* PROJECT DETAILS — ONLY AFTER CLICK */}
        {selectedProject && (
          <article
            className={`project-detail-overlay project-detail-${selectedProject.color}`}
            key={selectedProject.key}
          >
            <div className="project-detail-top">
              <div>
                <span className="project-detail-kicker">
                  PROJECT NODE / {selectedProject.id}
                </span>

                <span className="project-detail-category">
                  {selectedProject.category}
                </span>
              </div>

              <button
                type="button"
                className="project-close-button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <h3>{selectedProject.name}</h3>

            <p className="project-detail-description">
              {selectedProject.description}
            </p>

            <div className="project-detail-divider"></div>

            <div className="project-detail-content">
              <div>
                <span className="project-detail-label">
                  PROJECT OVERVIEW
                </span>

                <p>{selectedProject.overview}</p>
              </div>

              <div>
                <span className="project-detail-label">
                  ENGINEERING CONTRIBUTION
                </span>

                <p>{selectedProject.contribution}</p>
              </div>
            </div>

            <div className="project-detail-stack">
              <span className="project-detail-label">
                TECHNOLOGIES USED
              </span>

              <div className="project-tech-list">
                {selectedProject.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-detail-footer">
              <a
                className="project-github-link"
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="project-github-mark">GH</span>
                VIEW GITHUB REPOSITORY
                <ArrowUpRight size={17} />
              </a>

              <span>
                OUTPUT NODE / {selectedProject.id}
              </span>
            </div>
          </article>
        )}

        <div className="projects-bottom">
          <span>
            <span className="project-status-dot"></span>
            THREE PROJECT NODES / READY
          </span>

          <span>
            SKILLS → ENGINEERING → OUTPUT
          </span>
        </div>

      </div>
    </section>
  );
}

export default Projects;

