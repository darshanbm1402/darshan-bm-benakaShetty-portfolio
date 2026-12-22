import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import "./Projects.css";

const projectGroups = [
  {
    id: "fullstack",
    title: "Full-Stack & Frontend Development",
    subtitle:
      "Web applications combining modern frontend technologies, backend systems, database integration and interactive user experiences.",

    projects: [
      {
        number: "01",
        category: "Full-Stack Development · Enterprise Application",
        title: "SalesForge CRM",
        subtitle: "Enterprise Customer Relationship & Chatbot Platform",
        description:
          "Engineered an enterprise-oriented Customer Relationship Management platform designed to streamline customer interactions, sales pipeline management and organizational workflows. The application combines CRM functionality with conversational chatbot integration to improve customer engagement and operational efficiency.",
        highlights: [
          "Developed a full-stack CRM application featuring lead management and sales pipeline tracking.",
          "Implemented role-based access control to manage permissions across different organizational users.",
          "Designed automated follow-up workflows to support customer engagement and lead management.",
          "Integrated a conversational support chatbot to assist users with customer-related interactions.",
          "Designed intuitive dashboard interfaces alongside normalized MySQL tables and indexed SQL queries for efficient customer record retrieval.",
          "Developed REST API communication between the React frontend and Node.js backend.",
        ],

        technologies: [
          "React.js",
          "Node.js",
          "Express.js",
          "MySQL",
          "REST APIs",
          "UI/UX Design",
          "Chatbot Integration",
        ],

        github: "https://github.com/darshanbm1402/UptoSkills-SalesForge",
        // live: null,
      },

      {
        number: "02",
        category: "Full-Stack Development",
        title: "Readora",
        subtitle: "Full-Stack Library Management System",
        description:
          "Developed a full-stack library management platform designed to simplify book discovery and streamline library operations. The application integrates book catalog management, user account workflows and administrative functionality into a centralized digital platform.",
        highlights: [
          "Developed a responsive and interactive frontend using React.js and JavaScript.",
          "Built backend services and RESTful API endpoints using Node.js and Express.js.",
          "Integrated MongoDB for persistent storage of books, users and application records.",
          "Implemented authentication and role-based access control for different user roles.",
          "Designed CRUD workflows for managing library resources and user operations.",
        ],

        technologies: [
          "React.js",
          "JavaScript",
          "Node.js",
          "Express.js",
          "MongoDB",
          "REST APIs",
        ],

        github: "https://github.com/darshanbm1402/Readora",
        live: "https://readora-8rvx.onrender.com",
      },

      {
        number: "03",
        category: "Frontend Development · Database Design",
        title: "FoodZee",
        subtitle: "Culinary Ordering & Cart Management Platform",

        description:
          "Engineered a dynamic food ordering interface that provides users with an interactive menu browsing and cart management experience. The application focuses on responsive frontend interactions, real-time menu filtering and structured database design for managing food orders and related records.",

        highlights: [
          "Developed an interactive food ordering interface using JavaScript, HTML5 and CSS3.",
          "Implemented dynamic menu filtering to help users discover food items efficiently.",
          "Built multi-item cart management with persistent cart state.",
          "Applied DOM manipulation and JavaScript event handling for interactive application workflows.",
          "Designed relational MySQL schemas for managing orders and individual order line items.",
          "Applied database indexing concepts to support efficient order-related data retrieval.",
        ],

        technologies: [
          "JavaScript ES6+",
          "HTML5",
          "CSS3",
          "DOM Manipulation",
          "MySQL",
          "Database Schema Design",
        ],

        github: "https://github.com/darshanbm1402/CodecTech_FoodZeePress_project",
        live: "https://darshanbm1402.github.io/CodecTech_FoodZeePress_project/",
      },

      {
        number: "04",
        category: "Frontend Development · Recruitment Technology",
        title: "HireHub AI",
        subtitle: "Candidate Scoring & Recruitment Portal",

        description:
          "Created an interactive recruitment-focused web application designed to simplify candidate evaluation and improve hiring-related workflows. The project emphasizes structured candidate information, intuitive user interfaces and client-side validation to provide a smoother application experience.",

        highlights: [
          "Developed an interactive recruitment portal using HTML5, CSS3 and modern JavaScript.",
          "Created candidate evaluation interfaces to organize recruitment-related information.",
          "Implemented real-time client-side form validation to improve data accuracy and user experience.",
          "Designed interactive form workflows to reduce incomplete and invalid submissions.",
          "Focused on responsive UI/UX design and structured frontend application logic.",
        ],

        technologies: [
          "JavaScript ES6+",
          "HTML5",
          "CSS3",
          "DOM Scripting",
          "Form Validation",
          "UI/UX Design",
        ],

        github:
          "https://github.com/darshanbm1402/CodecTech_HireHubAI_project",

        live:
          "https://darshanbm1402.github.io/CodecTech_HireHubAI_project/",
      },
    ],
  },

  // {
  //   id: "java",
  //   title: "Java Development",
  //   subtitle:
  //     "Java-based applications demonstrating object-oriented programming, backend development and software engineering concepts.",

  //   projects: [
  //     {
  //       number: "05",
  //       category: "Java · Backend Development",
  //       title: "Enterprise Banking Platform",
  //       subtitle: "Banking Application & Backend Architecture",

  //       description:
  //         "Developed a Java-based banking application focused on implementing core banking workflows and structured backend application logic. The project explores object-oriented programming, database integration and software architecture for building a maintainable financial application.",

  //       highlights: [
  //         "Applied Java and object-oriented programming principles to structure application logic.",
  //         "Designed the application around banking-related operations and workflows.",
  //         "Worked with MySQL for relational database integration.",
  //         "Explored DevOps practices and application deployment workflows.",
  //       ],

  //       technologies: [
  //         "Java",
  //         "Spring",
  //         "MySQL",
  //         "OOP",
  //         "Database Integration",
  //         "DevOps",
  //       ],

  //       github: null,
  //       live: null,
  //     },

  //     // Add your second Java project when finalized.
  //   ],
  // },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
      }}
    >
      <div className="project-number">
        {project.number}
      </div>

      <div className="project-main">
        <div className="project-meta">
          {project.category}
        </div>
        <div className="project-title-row">
          <div>
            <h3>{project.title}</h3>
            <p className="project-subtitle">
              {project.subtitle}
            </p>
          </div>
        </div>

        <p className="project-description">
          {project.description}
        </p>
        <div className="project-highlights">
          <h4>Technical Highlights</h4>
          <ul>
            {project.highlights.map((highlight, i) => (
              <li key={i}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="project-tech-section">
          <h4>Technologies Used</h4>
          <div className="project-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Project links */}
        {(project.github || project.live) && (
          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <span className="github-symbol">GH</span>
                GitHub
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>

      <div className="project-arrow">
        <ArrowUpRight size={24} />
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        {/* Section label */}
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>03</span>
          Selected work
        </motion.div>

        {/* Section heading */}
        <div className="projects-header">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Building ideas into
            <span> real applications.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            A collection of software projects showcasing my
            experience in full-stack development, frontend
            engineering, database design, Java programming
            and backend systems.
          </motion.p>
        </div>

        {/* Project groups */}
        <div className="projects-content">
          {projectGroups.map((group, groupIndex) => (
            <div
              className="project-group"
              key={group.id}
            >
              <motion.div
                className="project-group-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >

                <div className="project-group-heading">
                  <span className="project-group-index">
                    0{groupIndex + 1}
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.subtitle}</p>
              </motion.div>

              <div className="projects-list">
                {group.projects.map((project, index) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;