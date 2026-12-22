import {
  GraduationCap,
  School,
  BookOpen,
} from "lucide-react";
import { motion } from "framer-motion";
import "./Education.css";

const education = [
  {
    year: "2023 — 2027",
    type: "Undergraduate",
    title: "Bachelor of Engineering",
    specialization: "Electronics and Communication Engineering",
    institution: "Nagarjuna College of Engineering and Technology",
    location: "Bengaluru, India",
    score: "8.80 / 10.00",
    scoreLabel: "CGPA",
    status: "Pursuing",
    icon: GraduationCap,
    description:
      "Pursuing an undergraduate engineering degree while developing a strong foundation in programming, software development, engineering concepts and emerging technologies.",
  },
  {
    year: "2021 — 2023",
    type: "Pre-University",
    title: "Pre-University Course",
    specialization: "Physics, Chemistry, Mathematics and Biology (PCMB)",
    institution: "Sri BGS PU Science and Commerce College",
    location: "Hassan, India",
    score: "87.33%",
    scoreLabel: "Percentage",
    status: "Completed",
    icon: School,
    description:
      "Completed pre-university education with a science-focused curriculum, building a foundation in analytical thinking, mathematics and scientific principles.",
  },
];

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="education-container">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>05</span>
          Academic background
        </motion.div>

        <div className="education-header">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Foundations for
            <span> the future.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            My academic journey has strengthened my analytical
            thinking, technical foundation and interest in
            building technology-driven solutions.
          </motion.p>
        </div>

        <div className="education-grid">
          {education.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="education-card"
                key={item.institution}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="education-card-top">
                  <div className="education-icon">
                    <Icon size={23} />
                  </div>
                  <span className="education-status">
                    {item.status}
                  </span>
                </div>
                <span className="education-year">
                  {item.year}
                </span>
                <h3>{item.title}</h3>
                <h4>{item.specialization}</h4>
                <div className="education-institution">
                  <BookOpen size={16} />
                  <span>{item.institution}</span>
                </div>
                <span className="education-location">
                  {item.location}
                </span>
                <p className="education-description">
                  {item.description}
                </p>
                <div className="education-score">
                  <div>
                    <span>{item.scoreLabel}</span>
                    <strong>{item.score}</strong>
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

export default Education;