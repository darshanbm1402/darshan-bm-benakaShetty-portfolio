import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";
import "./Skills.css";

const skillGroups = [
  {
    icon: Layout,
    title: "Frontend Development",
    description: "Creating responsive, interactive and user-friendly web interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Building server-side applications, APIs and application logic.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Authorization",
      "Server-side Development",
    ],
  },
  {
    icon: Database,
    title: "Databases",
    description: "Managing, structuring and interacting with application data.",
    skills: [
      "MongoDB",
      "MySQL",
      "SQL",
      "Database Design",
      "Data Modeling",
      "CRUD Operations",
    ],
  },
  {
    icon: Code2,
    title: "Programming Languages",
    description: "Programming fundamentals, object-oriented concepts and problem-solving.",
    skills: [
      "Java",
      "Python",
      "C",
      "C++",
      "Object-Oriented Programming",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Deployment",
    description: "Tools used for development, testing, version control and deployment.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "Jupyter Notebook",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description: "Exploring machine learning and AI-powered application development.",
    skills: [
      "TensorFlow",
      "Keras",
      "CNN",
      "OpenCV",
      "Data Processing",
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>02</span>
          Skills & capabilities
        </motion.div>

        <div className="skills-header">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The tools behind
            <span> the work.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Technologies and skills I use to build web applications,
            develop backend systems, work with databases and
            bring ideas to life.
          </motion.p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -7 }}
              >
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <ArrowUpRight
                    className="skill-arrow"
                    size={20}
                  />
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;