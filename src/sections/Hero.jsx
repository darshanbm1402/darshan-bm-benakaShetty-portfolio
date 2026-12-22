import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="hero-status"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="status-dot" />
          Available for opportunities
        </motion.div>
        <h1 className="hero-title">
          Building digital
          <span> experiences </span>
          that matter.
        </h1>
        <p className="hero-description">
          I'm Darshan B M, a Full-Stack Developer and
          AI/ML enthusiast focused on building modern,
          useful and intelligent applications.
        </p>

        <div className="hero-actions">
          <a
            href="#projects"
            className="hero-primary-button"
          >
            Explore my work
            <ArrowUpRight size={19} />
          </a>
          <a
            href="#contact"
            className="hero-secondary-button"
          >
            Let's connect
          </a>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
};

export default Hero;