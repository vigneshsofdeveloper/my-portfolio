import { motion } from "framer-motion";
import {
  Code2,
  Terminal,
  Database,
  Globe,
  Server,
  GitBranch,
  ArrowUpRight,
  Braces,
  CheckCircle2,
} from "lucide-react";

import "./About.css";

function About() {
  const technologies = [
    "Core Java",
    "Spring Framework",
    "Spring Boot",
    "Spring Security",
    "Hibernate",
    "JDBC",
    "React",
    "MySQL",
    "REST APIs",
    "Git & GitHub",
  ];

  const strengths = [
    {
      icon: <Code2 size={20} />,
      title: "Backend Development",
      description:
        "Developing backend applications using Java and Spring Boot.",
    },
    {
      icon: <Globe size={20} />,
      title: "Frontend Development",
      description: "Creating clean and responsive interfaces using React.",
    },
    {
      icon: <Database size={20} />,
      title: "Database Management",
      description:
        "Working with MySQL, JDBC and Hibernate for data persistence.",
    },
    {
      icon: <GitBranch size={20} />,
      title: "Practical Projects",
      description:
        "Applying technical knowledge to build full-stack applications.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* SECTION HEADING */}

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">DISCOVER MY STORY</span>

          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <p className="section-subtitle">
            A Java Full Stack Developer passionate about building practical
            solutions through technology.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="about-main">
          {/* INTRODUCTION */}

          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-label">
              <Braces size={18} />
              <span>WHO I AM</span>
            </div>

            <h3>
              Building solutions with
              <span> code and creativity.</span>
            </h3>

            <p>
              I'm Vignesh, a Java Full Stack Developer interested in building
              modern and responsive web applications. I enjoy understanding
              problems, exploring technologies and turning ideas into functional
              software.
            </p>

            <p>
              My technical foundation includes Core Java, JDBC, Hibernate,
              Spring Framework, Spring Boot, Spring Security, React and MySQL. I
              enjoy working across backend development, database integration and
              frontend design.
            </p>

            <p>
              Through projects like EventSphere, I've applied these technologies
              to develop practical application features, including
              authentication, REST APIs, database operations and ticket booking
              workflows.
            </p>

            <div className="about-focus">
              <CheckCircle2 size={19} />

              <span>
                Always learning, improving problem-solving skills and writing
                clean, maintainable code.
              </span>
            </div>

            <motion.a
              href="https://github.com/vigneshsofdeveloper"
              target="_blank"
              rel="noopener noreferrer"
              className="about-github-link"
              whileHover={{ x: 5 }}
            >
              Explore My GitHub
              <ArrowUpRight size={18} />
            </motion.a>
          </motion.div>

          {/* DEVELOPER PROFILE */}

          <motion.div
            className="about-profile"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="profile-window">
              <div className="profile-window-header">
                <div className="profile-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span className="profile-filename">developer.java</span>

                <Terminal size={17} />
              </div>

              <div className="profile-code">
                <div className="code-line">
                  <span className="code-number">01</span>
                  <span className="code-purple">public class</span>
                  <span className="code-blue"> Developer</span>
                  <span> {"{"} </span>
                </div>

                <div className="code-line">
                  <span className="code-number">02</span>
                  <span className="code-indent code-purple">
                    private String name =
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">03</span>
                  <span className="code-indent code-green">"Vignesh";</span>
                </div>

                <div className="code-line">
                  <span className="code-number">04</span>
                  <span className="code-indent code-purple">
                    private String role =
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">05</span>
                  <span className="code-indent code-green">
                    "Java Full Stack Developer";
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">06</span>
                  <span className="code-indent code-purple">
                    String[] interests = {"{"}
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">07</span>
                  <span className="code-indent code-green">
                    "Backend Development",
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">08</span>
                  <span className="code-indent code-green">
                    "Frontend Development",
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">09</span>
                  <span className="code-indent code-green">
                    "Problem Solving"
                  </span>
                </div>

                <div className="code-line">
                  <span className="code-number">10</span>
                  <span className="code-indent">{"};"}</span>
                </div>

                <div className="code-line">
                  <span className="code-number">11</span>
                  <span>{"}"}</span>
                </div>
              </div>

              <div className="profile-window-footer">
                <span>
                  <span className="profile-status-dot"></span>
                  Building and learning
                </span>

                <span>Java · React</span>
              </div>
            </div>

            {/* SPECIALIZATION */}

            <div className="about-specialization">
              <div className="specialization-icon">
                <Server size={22} />
              </div>

              <div>
                <span>CORE INTEREST</span>
                <h4>Full Stack Development</h4>
                <p>Connecting backend logic with frontend experiences.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* TECHNOLOGIES */}

        <motion.div
          className="about-technologies"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="technologies-heading">
            <div>
              <span className="about-label">MY TECHNICAL TOOLKIT</span>

              <h3>Technologies I Work With</h3>
            </div>

            <Code2 size={27} />
          </div>

          <div className="about-tech-list">
            {technologies.map((technology) => (
              <motion.span
                key={technology}
                variants={itemVariants}
                whileHover={{ y: -3 }}
              >
                {technology}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* DEVELOPMENT STRENGTHS */}

        <motion.div
          className="about-strengths"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {strengths.map((item) => (
            <motion.div
              className="strength-card"
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="strength-icon">{item.icon}</div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
