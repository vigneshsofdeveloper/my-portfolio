import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Server,
  Brain,
  GitBranch,
  Layers,
  Terminal,
} from "lucide-react";

import "./Skills.css";

function Skills() {
  const categories = [
    {
      title: "Backend Development",
      number: "01",
      description: "Building application logic and secure backend services.",
      icon: Server,
      skills: [
        "Core Java",
        "Spring Framework",
        "Spring Boot",
        "Spring Security",
        "Hibernate",
        "JDBC",
      ],
    },
    {
      title: "Frontend Development",
      number: "02",
      description: "Creating responsive and interactive user interfaces.",
      icon: Globe,
      skills: ["React", "JavaScript", "HTML5", "CSS3"],
    },
    {
      title: "Database Management",
      number: "03",
      description: "Managing relational data and database integration.",
      icon: Database,
      skills: ["MySQL", "SQL", "JPA", "Hibernate ORM"],
    },
    {
      title: "AI & Emerging Technologies",
      number: "04",
      description: "Exploring AI-powered application development.",
      icon: Brain,
      skills: ["Spring AI", "LLM Basics", "RAG Fundamentals"],
    },
    {
      title: "Tools & Workflow",
      number: "05",
      description: "Tools used for development and collaboration.",
      icon: GitBranch,
      skills: ["Git", "GitHub", "Eclipse", "VS Code", "Postman"],
    },
    {
      title: "Development Concepts",
      number: "06",
      description: "Applying software engineering fundamentals.",
      icon: Layers,
      skills: [
        "REST APIs",
        "Object-Oriented Programming",
        "MVC Architecture",
        "JWT Authentication",
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        {/* SECTION HEADING */}

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">MY TECHNICAL EXPERTISE</span>

          <h2 className="section-title">
            Skills & <span>Technologies</span>
          </h2>

          <p className="section-subtitle">
            Technologies, tools and development concepts I use to build
            practical full-stack applications.
          </p>
        </motion.div>

        {/* SKILL CATEGORIES */}

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.article
                className="skill-card"
                key={category.number}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="skill-number">{category.number}</span>
                </div>

                <h3>{category.title}</h3>

                <p className="skill-description">{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="skill-card-bottom">
                  <span>TECHNICAL SKILLS</span>
                  <Terminal size={16} />
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* FOOTER NOTE */}

        <motion.div
          className="skills-footer-note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Code2 size={19} />

          <p>
            Continuously learning, experimenting and improving through hands-on
            development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
