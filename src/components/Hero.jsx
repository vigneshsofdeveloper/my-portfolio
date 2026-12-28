import { motion } from "framer-motion";
import { Linkedin, Mail, Download, Github, ArrowUpRight } from "lucide-react";
import { Link } from "react-scroll";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        {/* Hero Text Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <motion.span
            className="hero-greeting"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hello, I'm Vignesh
          </motion.span>

          <h1>
            Building Digital
            <span> Experiences</span>
            <br />
            Through Code.
          </h1>

          <h2>Java Full Stack Developer</h2>

          <p>
            I develop responsive and scalable web applications using Java,
            Spring Boot, React and MySQL. I enjoy solving real-world problems
            and transforming ideas into practical digital experiences.
          </p>

          {/* Action Buttons */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link to="projects" smooth duration={500}>
              <button className="primary-btn">
                View My Work
                <ArrowUpRight size={18} />
              </button>
            </Link>

            <a href="/resume.pdf" download className="secondary-btn">
              <Download size={18} />
              Download CV
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="hero-socials"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a
              href="https://github.com/vigneshsofdeveloper"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={21} />
              <span>GitHub</span>
            </a>

            <a
              href="YOUR_LINKEDIN_PROFILE_URL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={21} />
              <span>LinkedIn</span>
            </a>

            <a href="mailto:YOUR_EMAIL_ADDRESS" aria-label="Send email">
              <Mail size={21} />
              <span>Email</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.85, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          <motion.div
            className="image-glow"
            whileHover={{ scale: 1.035 }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
          >
            <div className="profile-frame">
              <img
                className="profile-image"
                src="/images/profile.png"
                alt="Vignesh, Java Full Stack Developer"
              />
            </div>
          </motion.div>

          {/* Floating Developer Card */}
          <motion.div
            className="floating-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1,
              duration: 0.6,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
