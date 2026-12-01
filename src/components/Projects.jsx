
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      category: "Frontend Development",
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website showcasing my skills, projects, and contact information.",
      tech: ["React", "JavaScript", "CSS"],
      demo: "#",
    },
    {
      number: "02",
      category: "Full Stack Development",
      title: "Bharat Mart",
      description:
        "A full-stack e-commerce application with product management, shopping cart, and order functionality.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      demo: "https://bharat-mart-theta.vercel.app/",
    },
    {
      number: "03",
      category: "Web Application",
      title: "Resume Analyzer",
      description:
        "A web application that analyzes resumes and provides ATS score and feedback.",
      tech: ["React", "Node.js", "Express"],
      demo: "https://resume-analyzer-two-gules.vercel.app",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <p>MY WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p className="projects-subtitle">
            Here are some of my recent projects.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <a
                href={project.demo}
                target={project.demo === "#" ? undefined : "_blank"}
                rel={project.demo === "#" ? undefined : "noopener noreferrer"}
                className="project-button"
                onClick={(e) => {
                  if (project.demo === "#") {
                    e.preventDefault();
                    alert("Portfolio website will be available after deployment.");
                  }
                }}
              >
                <span>Live Demo</span>
                <span>↗</span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
