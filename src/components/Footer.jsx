import { ArrowUp, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import "./Footer.css";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* Top section */}
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" aria-label="Darshan home">
              D<span>/</span>
            </a>

            <p>
              Building digital experiences with code,
              curiosity and purpose.
            </p>

            <span className="footer-location">
              <span className="location-dot"></span>
              Based in Bengaluru, India
            </span>
          </div>

          {/* Navigation */}
          <div className="footer-navigation">
            <span className="footer-heading">EXPLORE</span>
            <nav className="footer-links" aria-label="Footer navigation">
              {navigationLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.label}
                  <ArrowUpRight size={13} />
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Back to top */}
          <div className="footer-top-action">
            <span className="footer-heading">BACK TO TOP</span>
            <motion.button
              className="back-to-top"
              onClick={scrollToTop}
              whileHover={{ y: -5, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Scroll back to top"
              type="button"
            >
              <ArrowUp size={21} />
            </motion.button>
          </div>
        </div>

        {/* Bottom section */}
        <div className="footer-bottom">
          <span className="footer-copyright">
            © {new Date().getFullYear()} Darshan B M.
            All rights reserved.
          </span>
          <span className="footer-status">
            Designed & built with <span>React</span>
          </span>
          <a href="#contact" className="footer-cta">
            Let's talk
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;