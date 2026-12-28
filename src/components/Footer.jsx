import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, ArrowUpRight } from "lucide-react";
import { Link } from "react-scroll";

import "./Footer.css";

function Footer() {
  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Journey",
    "Contact",
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/vigneshsofdeveloper",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:your-email@example.com",
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* FOOTER TOP */}

        <motion.div
          className="footer-top"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* BRAND */}

          <div className="footer-brand">
            <Link
              to="home"
              smooth
              duration={500}
              className="footer-logo"
              aria-label="Vignesh - Back to home"
            >
              Vignesh<span>.</span>
            </Link>

            <p>
              Java Full Stack Developer passionate about building modern
              applications, writing clean code, and solving real-world problems.
            </p>

            <span className="footer-status">
              <span className="status-dot"></span>
              Open to opportunities
            </span>
          </div>

          {/* NAVIGATION */}

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h3>Explore</h3>

            {navItems.map((item) => (
              <Link
                key={item}
                to={item.toLowerCase()}
                smooth
                duration={500}
                offset={-80}
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* SOCIAL LINKS */}

          <div className="footer-social">
            <h3>Let's Connect</h3>

            <p>Have an opportunity or an interesting idea? Let's connect.</p>

            <div className="footer-social-links">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const isEmail = social.label === "Email";

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vignesh. All rights reserved.</p>

          <p className="footer-made">
            Designed & Developed with
            <Heart size={15} fill="currentColor" />
            using React
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
