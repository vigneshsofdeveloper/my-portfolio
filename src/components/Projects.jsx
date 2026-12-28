import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Code2 } from "lucide-react";

import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "EventSphere",
      category: "Full Stack Web Application",
      number: "01",
      description:
        "A full-stack event management platform featuring user authentication, event booking, payment processing simulation, QR ticket generation and ticket scanning.",
      image: "/images/eventsphere.png",
      technologies: ["React", "Spring Boot", "Spring Security", "MySQL", "JWT"],
      live: "https://eventsphere-frontend-tan.vercel.app/",
      githubLinks: [
        {
          label: "Frontend",
          url: "https://github.com/vigneshsofdeveloper/eventsphere-frontend",
        },
        {
          label: "Backend",
          url: "https://github.com/vigneshsofdeveloper/EventSphere-Backend",
        },
      ],
    },

    {
      title: "FoodieGo",
      category: "Java Web Application",
      number: "02",
      description:
        "A food delivery application developed using Java, JSP and MySQL, designed to provide a convenient platform for browsing food and managing food orders.",
      image: "/images/foodiego.png",
      technologies: ["Java", "JSP", "Servlets", "MySQL", "HTML", "CSS"],
      live: "",
      githubLinks: [],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        {/* SECTION HEADING */}

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">MY RECENT WORK</span>

          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>

          <p className="section-subtitle">
            Practical applications that reflect my journey in full-stack
            development and problem solving.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.title}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.25 },
              }}
            >
              {/* PROJECT IMAGE */}

              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} application preview`}
                  loading="lazy"
                />

                <div className="project-overlay">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} live application`}
                    >
                      <ExternalLink size={21} />
                    </a>
                  )}

                  {project.githubLinks.map((repo) => (
                    <a
                      key={repo.label}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} ${repo.label} repository`}
                      title={`${repo.label} repository`}
                    >
                      <Github size={21} />
                    </a>
                  ))}
                </div>

                <span className="project-index">{project.number}</span>
              </div>

              {/* PROJECT DETAILS */}

              <div className="project-info">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>

                  <Code2 size={17} />
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                {/* TECHNOLOGIES */}

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {/* PROJECT LINKS */}

                <div className="project-actions">
                  {project.live ?
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View Live Project
                      <ArrowUpRight size={18} />
                    </a>
                  : <span className="project-link project-coming-soon">
                      Project Showcase
                    </span>
                  }

                  {project.githubLinks.length > 0 && (
                    <div className="project-repo-links">
                      {project.githubLinks.map((repo) => (
                        <a
                          key={repo.label}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {repo.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
