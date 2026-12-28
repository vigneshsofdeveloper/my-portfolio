import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Server,
  Globe,
  Rocket,
  Brain,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import "./Journey.css";

function Journey() {
  const journey = [
    {
      type: "FOUNDATION",
      year: "Programming Fundamentals",
      title: "Started My Coding Journey",
      place: "Building Strong Foundations",
      description:
        "Developed a strong programming foundation through Core Java, object-oriented programming, logical thinking and problem-solving.",
      skills: ["Core Java", "OOP", "Problem Solving"],
      icon: Code2,
    },
    {
      type: "BACKEND DEVELOPMENT",
      year: "Backend Learning",
      title: "Exploring Java Backend",
      place: "Application Logic & APIs",
      description:
        "Expanded my backend knowledge by working with database connectivity, ORM concepts and Java frameworks to understand how applications work behind the scenes.",
      skills: ["JDBC", "Hibernate", "Spring Framework", "Spring Boot", "MySQL"],
      icon: Server,
    },
    {
      type: "FRONTEND DEVELOPMENT",
      year: "Frontend Learning",
      title: "Building User Interfaces",
      place: "Modern Web Development",
      description:
        "Learned to create responsive and interactive web interfaces, combining frontend technologies with backend application workflows.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      icon: Globe,
    },
    {
      type: "FULL STACK PROJECT",
      year: "Project Development",
      title: "EventSphere",
      place: "Full Stack Event Management",
      description:
        "Built a full-stack event management platform with user authentication, event booking, payment simulation, QR ticket generation and scanning. Worked across frontend, backend, database integration and deployment.",
      skills: ["React", "Spring Boot", "Spring Security", "JWT", "MySQL"],
      icon: Rocket,
    },
    {
      type: "JAVA WEB PROJECT",
      year: "Project Development",
      title: "FoodieGo",
      place: "Food Delivery Application",
      description:
        "Developed a food delivery application using Java, JSP and MySQL, applying Java web development concepts in a practical project.",
      skills: ["Java", "JSP", "MySQL"],
      icon: Code2,
    },
    {
      type: "CONTINUOUS LEARNING",
      year: "Ongoing Learning",
      title: "Exploring AI & Emerging Technologies",
      place: "Expanding Technical Knowledge",
      description:
        "Continuously exploring modern development approaches and AI integration through Spring AI, large language model fundamentals and retrieval-augmented generation concepts.",
      skills: ["Spring AI", "LLM Basics", "RAG Fundamentals"],
      icon: Brain,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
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
    <section className="journey" id="journey">
      <div className="journey-container">
        {/* SECTION HEADING */}

        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">MY DEVELOPMENT PATH</span>

          <h2 className="section-title">
            My <span>Journey</span>
          </h2>

          <p className="section-subtitle">
            From programming fundamentals to full-stack projects, each milestone
            represents a step in my continuous learning and development.
          </p>
        </motion.div>

        {/* TIMELINE */}

        <motion.div
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
          />

          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className={`timeline-item ${
                  index % 2 === 0 ? "left" : "right"
                }`}
                key={item.title}
                variants={itemVariants}
              >
                {/* TIMELINE ICON */}

                <motion.div
                  className="timeline-dot"
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </motion.div>

                {/* TIMELINE CARD */}

                <motion.article
                  className="timeline-card"
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="timeline-card-top">
                    <span className="timeline-type">{item.type}</span>

                    <span className="timeline-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="timeline-year">
                    <CalendarDays size={15} />
                    {item.year}
                  </span>

                  <h3>{item.title}</h3>

                  <h4>{item.place}</h4>

                  <p>{item.description}</p>

                  {/* TECHNOLOGIES */}

                  <div className="timeline-skills">
                    {item.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="timeline-card-footer">
                    <span>CONTINUOUS GROWTH</span>
                    <ArrowUpRight size={17} />
                  </div>
                </motion.article>
              </motion.div>
            );
          })}
        </motion.div>

        {/* JOURNEY ENDING */}

        <motion.div
          className="journey-ending"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GraduationCap size={25} />

          <h3>The Journey Continues</h3>

          <p>Learning, building and improving — one project at a time.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default Journey;
