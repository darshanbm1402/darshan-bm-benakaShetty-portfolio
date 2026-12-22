import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import "./Contact.css";

// EDIT YOUR CONTACT DETAILS HERE
const contactDetails = {
  email: "darshanbm00886@gmail.com",
  phone: "+919108848257",
  linkedin: "https://www.linkedin.com/in/darshanbm14/",
  github: "https://github.com/darshanbm1402",
};

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* <span>05</span> */}
          Contact
        </motion.div>

        <motion.div
          className="contact-main"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="contact-eyebrow">Have an idea?</p>
          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>
          <p className="contact-description">
            Whether it's a project, an opportunity, or simply
            a conversation about technology, I'd love to hear
            from you.
          </p>
          <a
            href={`mailto:${contactDetails.email}`}
            className="contact-button"
          >
            Start a conversation
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

        <div className="contact-grid">
          <motion.a
            href={`mailto:${contactDetails.email}`}
            className="contact-card"
            whileHover={{ y: -5 }}
          >
            <div className="contact-card-icon">
              <Mail size={20} />
            </div>
            <div>
              {/* <span>Email</span> */}
              <strong>{contactDetails.email}</strong>
            </div>
          </motion.a>

          <motion.div
            className="contact-card"
            whileHover={{ y: -5 }}
          >
            <div className="contact-card-icon">
              <MapPin size={20} />
            </div>
            <div>
              {/* <span>Based in</span> */}
              <strong>Bengaluru, India</strong>
            </div>
          </motion.div>

          {/* Phone: replace the placeholder above with your number */}
          <motion.a
            href={`tel:${contactDetails.phone}`}
            className="contact-card"
            whileHover={{ y: -5 }}
          >
            <div className="contact-card-icon">
              <Phone size={20} />
            </div>
            <div>
              {/* <span>Call</span> */}
              <strong>{contactDetails.phone}</strong>
            </div>
          </motion.a>

          <motion.a
            href={contactDetails.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            whileHover={{ y: -5 }}
          >
            <div className="contact-card-icon">
              <span className="linkedin-symbol">in</span>
            </div>
            <div>
              {/* <span>Connect</span> */}
              <strong>LinkedIn</strong>
            </div>
          </motion.a>

          <motion.a
            href={contactDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            whileHover={{ y: -5 }}
          >
            <div className="contact-card-icon">
              <span className="github-symbol">GH</span>
            </div>
            <div>
              {/* <span>Code</span> */}
              <strong>GitHub</strong>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Contact;