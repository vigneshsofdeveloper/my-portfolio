import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

// EMAILJS CONFIGURATION
const SERVICE_ID = "service_txena0o";
const TEMPLATE_ID = "template_fj5lk0b";
const PUBLIC_KEY = "tAmN45b7XU3CZn2v5";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: "vignesh.sofdev@gmail.com",
      link: "mailto:vignesh.sofdev@gmail.com",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/vigneshsofdeveloper",
      link: "https://github.com/vigneshsofdeveloper",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    if (status) {
      setStatus("");
    }
  };

  // SEND EMAIL USING EMAILJS
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("Sending your message...");

    try {
      const templateParams = {
        from_name: form.name.trim(),
        reply_to: form.email.trim(),
        message: form.message.trim(),
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });

      setStatus(
        "Your message was sent successfully! Thank you for reaching out.",
      );

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus(
        "Unable to send your message. Please try again later or contact me directly by email.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        {/* SECTION HEADING */}

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">GET IN TOUCH</span>

          <h2 className="section-title">
            Let's Start a <span>Conversation</span>
          </h2>

          <p className="section-subtitle">
            Have an opportunity, an idea, or a project in mind? I'd be happy to
            hear from you.
          </p>
        </motion.div>

        {/* CONTACT CONTENT */}

        <div className="contact-content">
          {/* LEFT SIDE */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-small-label">CONTACT INFORMATION</span>

            <h3>
              Let's build something
              <span> meaningful together.</span>
            </h3>

            <p className="contact-description">
              I'm interested in Java Full Stack Developer opportunities and
              exciting software development projects. Feel free to reach out.
            </p>

            {/* CONTACT LINKS */}

            <div className="contact-items">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    href={item.link}
                    key={item.title}
                    className="contact-item"
                    target={item.title === "Email" ? undefined : "_blank"}
                    rel={
                      item.title === "Email" ? undefined : "noopener noreferrer"
                    }
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="contact-icon">
                      <Icon size={21} />
                    </div>

                    <div className="contact-item-details">
                      <span>{item.title}</span>
                      <h4>{item.value}</h4>
                    </div>

                    <ArrowUpRight className="contact-arrow" size={19} />
                  </motion.a>
                );
              })}
            </div>

            {/* LOCATION */}

            <div className="contact-location">
              <div className="location-icon">
                <MapPin size={19} />
              </div>

              <div>
                <span>LOCATION</span>
                <p>India</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - FORM */}

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="form-heading">
              <span>HAVE A PROJECT IN MIND?</span>
              <h3>Send Me a Message</h3>
              <p>Fill out the form and let's connect.</p>
            </div>

            {/* NAME */}

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={80}
                required
              />
            </div>

            {/* EMAIL */}

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            {/* MESSAGE */}

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your idea..."
                value={form.message}
                onChange={handleChange}
                maxLength={2000}
                required
              />
            </div>

            {/* SUBMIT BUTTON */}

            <motion.button
              type="submit"
              className="contact-submit"
              disabled={sending}
              whileHover={sending ? undefined : { y: -3 }}
              whileTap={sending ? undefined : { scale: 0.98 }}
            >
              <span>{sending ? "Sending..." : "Send Message"}</span>

              <Send size={18} />
            </motion.button>

            <p className="form-note" role="status" aria-live="polite">
              {status || "Your message will be sent directly to my inbox."}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
