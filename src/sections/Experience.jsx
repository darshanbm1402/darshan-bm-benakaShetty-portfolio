import {
  BriefcaseBusiness,
  Code2,
  Users,
  Database,
} from "lucide-react";
import { motion } from "framer-motion";
import "./Experience.css";

const experiences = [
  {
    year: "Sep 2026 — Dec 2026",
    type: "Internship",
    title: "Full Stack Development Intern",
    company: "UptoSkills",
    location: "Remote, India",
    description:
      "Contributed to the development of SalesForge, a multi-module enterprise CRM platform, working across UI/UX design, frontend engineering, backend APIs and database integration.",
    highlights: [
      "Developed frontend interfaces and backend REST APIs using React.js, Node.js, Express.js and MySQL.",
      "Integrated an AI Chatbot Assistant for customer support, lead capture and user onboarding.",
      "Designed normalized MySQL schemas and implemented secure JWT authentication.",
      "Achieved average API query response times below 120ms.",
      "Promoted to Team Captain during the final month, leading sprint planning, task delegation, code reviews and Git collaboration.",
    ],
    icon: BriefcaseBusiness,
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
  },
  {
    year: "Aug 2025 — Sep 2026",
    type: "Traineeship",
    title: "Full-Stack Development Trainee",
    company: "TORRIMINDS",
    location: "Bengaluru, India",
    description:
      "Developed and maintained responsive web applications while gaining practical experience in frontend development, REST API integration, performance optimization and collaborative software development.",
    highlights: [
      "Developed 5+ responsive Single Page Applications using React.js, JavaScript (ES6+) and REST APIs.",
      "Implemented reusable components and clean state management practices.",
      "Optimized frontend bundle sizes and CSS rendering paths, reducing initial page load latency by 25%.",
      "Collaborated in Agile/Scrum workflows and validated backend endpoints using Postman.",
      "Reviewed and merged 30+ pull requests following Git collaboration practices.",
    ],
    icon: Code2,
    technologies: ["React.js", "JavaScript", "REST APIs", "Git", "Postman"],
  },
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>04</span>
          Professional experience
        </motion.div>

        <div className="experience-header">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Growing through
            <span> experience.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Turning technical knowledge into practical solutions
            through internships, real-world projects, teamwork
            and continuous development.
          </motion.p>
        </div>

        <div className="timeline">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="timeline-item"
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="timeline-marker">
                  <Icon size={19} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <span className="timeline-year">
                      {item.year}
                    </span>
                    <span className="timeline-type">
                      {item.type}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <div className="experience-company">
                    <h4>{item.company}</h4>
                    <span>{item.location}</span>
                  </div>
                  <p className="experience-description">
                    {item.description}
                  </p>
                  <div className="experience-highlights">
                    <h5>Key contributions</h5>
                    <ul>
                      {item.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-tech">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;