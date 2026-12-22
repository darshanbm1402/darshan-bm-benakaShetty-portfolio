import { useState } from "react";
import { Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./Certificates.css";

const certificates = [
  // 2026 - Web Development
  {
    id: 1,
    title: "Angular Certification",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "Angular framework fundamentals and modern web application development.",
    sortDate: 202612,
  },
  {
    id: 2,
    title: "TypeScript",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "TypeScript fundamentals, types and structured JavaScript development.",
    sortDate: 202611,
  },
  {
    id: 3,
    title: "Creating Responsive Webpages Using Bootstrap",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "Responsive webpage development using Bootstrap and modern layout techniques.",
    sortDate: 202610,
  },
  {
    id: 4,
    title: "HTML5",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "HTML5 structure, semantic elements and modern web fundamentals.",
    sortDate: 202609,
  },
  {
    id: 5,
    title: "CSS3",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "CSS styling, layouts and responsive interface development.",
    sortDate: 202608,
  },
  {
    id: 6,
    title: "JavaScript",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "JavaScript programming and interactive web development.",
    sortDate: 202607,
  },
  {
    id: 7,
    title: "Website Creation",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "Website creation and foundational frontend development.",
    sortDate: 202606,
  },
  {
    id: 8,
    title: "Twitter Bootstrap",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "Web Development",
    description: "Bootstrap framework and responsive web interface development.",
    sortDate: 202605,
  },
  {
    id: 9,
    title: "HTML, CSS & JavaScript Essentials 1 & 2",
    issuer: "Cisco Networking Academy",
    year: "2025 - 2026",
    category: "Web Development",
    description: "Core foundations of front-end web development.",
    sortDate: 202604,
  },

  // 2026 - Programming
  {
    id: 10,
    title: "Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0",
    issuer: "Red Hat",
    year: "March 2026",
    category: "Programming",
    description: "Python programming fundamentals and practical development concepts.",
    sortDate: 202603,
  },
  {
    id: 11,
    title: "Data Structures and Algorithms using Java",
    issuer: "NPTEL",
    year: "Jul - Oct 2026",
    category: "Programming",
    description: "Data structures, algorithms and problem-solving using Java.",
    sortDate: 202610,
  },
  {
    id: 12,
    title: "Programming in Java",
    issuer: "NPTEL",
    year: "Jan - Apr 2025",
    category: "Programming",
    achievement: "Elite Gold · Top 2%",
    description: "Java programming, object-oriented concepts and software development.",
    sortDate: 202504,
  },

  // 2026 - Software Development
  {
    id: 13,
    title: "Object Oriented System Development using UML, Java and Patterns",
    issuer: "NPTEL",
    year: "Jan - Apr 2026",
    category: "Software Development",
    description: "Object-oriented design, UML modelling and software design patterns.",
    sortDate: 202604,
  },

  // 2026 - Database
  {
    id: 14,
    title: "SQL",
    issuer: "HackerRank",
    year: "2026",
    category: "Database",
    description: "SQL queries and relational database fundamentals.",
    sortDate: 202602,
  },

  // 2026 - AI and Emerging Technology
  {
    id: 15,
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    year: "July 2026",
    category: "AI & Emerging Technology",
    description: "Fundamental concepts, applications and foundations of artificial intelligence.",
    sortDate: 202607,
  },
  {
    id: 16,
    title: "Prompt Engineering for Everyone",
    issuer: "Cognitive Class",
    year: "July 2026",
    category: "AI & Emerging Technology",
    description: "Prompt engineering principles and effective interaction with generative AI models.",
    sortDate: 202607,
  },
  {
    id: 17,
    title: "Programming using C & Data Structures from basic to advanced",
    issuer: "Udemy",
    year: "2024",
    category: "Programming",
    description: "Foundational concepts and applications of C programming.",
    sortDate: 202601,
  },

  // 2025-2026 - UI/UX Design
  {
    id: 18,
    title: "User Experience",
    issuer: "Infosys Springboard",
    year: "2026",
    category: "UI/UX Design",
    description: "User experience fundamentals and user-centred design principles.",
    sortDate: 202606,
  },
  {
    id: 19,
    title: "Foundations of User Experience (UX) Design",
    issuer: "Coursera",
    year: "December 2025",
    category: "UI/UX Design",
    description: "UX design fundamentals, design thinking and user-centred design processes.",
    sortDate: 202512,
  },

  // 2026 - Electronics and Sensors
  {
    id: 20,
    title: "Microsensors and Nanosensors",
    issuer: "NPTEL · IIT Guwahati",
    year: "Jul - Oct 2026",
    category: "Electronics & Sensors",
    description: "Fundamentals of microsensors, nanosensors and their underlying technologies.",
    sortDate: 202610,
  },

  // Additional 2026 - Backend Development
  {
    id: 21,
    title: "Node.js",
    issuer: "HackerRank",
    year: "November 2026",
    category: "Backend Development",
    description: "Node.js fundamentals and server-side JavaScript development.",
    sortDate: 202611,
  },
  {
    id: 22,
    title: "REST API",
    issuer: "HackerRank",
    year: "October 2026",
    category: "Backend Development",
    description: "REST API concepts, HTTP methods and API development fundamentals.",
    sortDate: 202610,
  },

  // Additional 2026 - Web Development
  {
    id: 23,
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    year: "September 2026",
    category: "Web Development",
    description: "Frontend development concepts and practical React application skills.",
    sortDate: 202609,
  },
  {
    id: 24,
    title: "React",
    issuer: "HackerRank",
    year: "September 2026",
    category: "Web Development",
    description: "React fundamentals and component-based frontend development.",
    sortDate: 202609,
  },

  // Additional 2026 - Database
  {
    id: 25,
    title: "Mastering MySQL: Database Creation, Management & SQL Queries",
    issuer: "Udemy",
    year: "July 2026",
    category: "Database",
    description: "MySQL database creation, management and SQL query development.",
    sortDate: 202607,
  },
];

const categories = [
  "All",
  "Web Development",
  "Backend Development",
  "Programming",
  "Software Development",
  "Database",
  "AI & Emerging Technology",
  "UI/UX Design",
  "Electronics & Sensors",
];


const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const sortedCertificates = [...certificates].sort(
    (a, b) => b.sortDate - a.sortDate
  );
  const filteredCertificates =
    activeCategory === "All"
      ? sortedCertificates
      : sortedCertificates.filter(
          (certificate) => certificate.category === activeCategory
        );

  return (
    <section id="certificates" className="certificates-section">
      <div className="certificates-container">
        <motion.div
          className="section-heading certificates-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            Certifications
          </span>

          <h2>
            Learning that <span>keeps moving.</span>
          </h2>
          <p>
            Certifications and learning milestones that strengthen
            my foundations in programming, web development,
            software engineering, artificial intelligence and technology.
          </p>
        </motion.div>

        <div className="certificates-toolbar">
          <div className="certificates-count">
            <span className="count-number">
              {filteredCertificates.length}
            </span>
            <span>
              {filteredCertificates.length === 1
                ? "Certificate"
                : "Certificates"}
            </span>
          </div>

          <div
            className="certificate-filters"
            aria-label="Filter certificates"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`certificate-filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="certificates-grid">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((certificate, index) => (
              <motion.article
                layout
                key={certificate.id}
                className="certificate-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  layout: { duration: 0.3 },
                }}
                whileHover={{ y: -5 }}
              >
                <div className="certificate-top">
                  <div className="certificate-icon">
                    <Award size={21} />
                  </div>
                  <span className="certificate-year">
                    {certificate.year}
                  </span>
                </div>

                <div className="certificate-content">
                  <span className="certificate-category">
                    {certificate.category}
                  </span>
                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">
                    {certificate.issuer}
                  </p>
                  {certificate.achievement && (
                    <span className="certificate-achievement">
                      {certificate.achievement}
                    </span>
                  )}
                  <p className="certificate-description">
                    {certificate.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Certificates;