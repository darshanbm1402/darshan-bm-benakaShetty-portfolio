import { ArrowUpRight, 
  Code2, 
  BrainCircuit, 
  Layers3 
} from "lucide-react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>01</span>
          About me
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-heading"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>
              Engineering full-stack applications with
              <span> intelligent capabilities.</span>
            </h2>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p>
             I'm Darshan B M. I build scalable web platforms and integrate intelligent AI/ML models into user-facing products. From database schemas to responsive UIs, I focus on performance, reliability, and clean code.
            </p>
            <p>
              Driven by
              <strong> Clean Architecture</strong> and
              <strong> Continuous Learning</strong>, I build reliable software that delivers measurable impact.
            </p>
            <a href="#projects" className="about-link">
              See what I've built
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        <div className="about-cards">
          <motion.div
            className="about-card"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div className="about-card-icon">
              <Code2 size={22} />
            </div>
            <h3>Full-Stack</h3>
            <p>
              Building responsive interfaces and reliable
              backend systems.
            </p>
          </motion.div>

          <motion.div
            className="about-card"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div className="about-card-icon">
              <BrainCircuit size={22} />
            </div>
            <h3>User Experience (UX)</h3>
            <p>
              Crafting accessible, intuitive flows that turn complex interactions into effortless experiences.
            </p>
          </motion.div>

          <motion.div
            className="about-card"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div className="about-card-icon">
              <Layers3 size={22} />
            </div>
            <h3>API & Database Engineering</h3>
            <p>
              Designing structured schemas, relational workflows, and secure, high-throughput REST/GraphQL endpoints.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;