import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";
import "./App.css";
import myPhoto from "./assets/aakash.jpeg";

const sectionAnim = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.35, ease: "easeOut" },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Aakash | Tech Explorer</h2>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a href="#internship" onClick={() => setMenuOpen(false)}>Internship</a>
          <a href="#certificate" onClick={() => setMenuOpen(false)}>Certification</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Aakash S.</h1>
          <h3>Full Stack Developer</h3>
          <p>I build modern websites using React, Java, Spring Boot and MySQL.</p>
          <a href="#contact" className="btn">Contact Me</a>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/aakash-seralathan" target="_blank">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
            </a>
            <a href="https://github.com/Aakashseralathan" target="_blank">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />
            </a>
          </div>
        </div>

        <motion.div
          className="hero-animation-wrapper"
          initial={{ opacity: 0, x: 300, scale: 0.5 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-animation">
            <div className="orbit">
              <span>React</span>
              <span>Java</span>
              <span>Spring</span>
              <span>MySQL</span>
            </div>

            <div className="code-card">
              <p><span>const</span> developer = "Aakash";</p>
              <p><span>skills</span> = ["React", "Java"];</p>
              <p><span>build</span>("Full Stack App");</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="about" className="section about-section " >
        <div className="about-content">
          <h2>About Me</h2>
          <p>
            Passionate MSc Computer Science student with strong interest in
            Full Stack Web Development and Software Engineering. Skilled in
            React, Java, Spring Boot and MySQL with hands-on experience through
            internships, freelance projects and real-world application
            development. Continuously learning modern technologies and building
            innovative solutions to solve real-world problems.
          </p>
        </div>

        <div className="about-image">
          <img src={myPhoto} alt="Aakash" />
        </div>
      </section>

      <motion.section id="skills" className="section" {...sectionAnim} >
        <h2>Skills</h2>
        <div className="skill-grid">
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" /><h3>HTML</h3><div className="bar"><div className="fill html"></div></div><p>90%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" /><h3>CSS</h3><div className="bar"><div className="fill css"></div></div><p>80%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" /><h3>JavaScript</h3><div className="bar"><div className="fill js"></div></div><p>75%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" /><h3>React</h3><div className="bar"><div className="fill react"></div></div><p>70%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" /><h3>Java</h3><div className="bar"><div className="fill java"></div></div><p>90%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="Spring Boot" /><h3>Spring Boot</h3><div className="bar"><div className="fill spring"></div></div><p>75%</p></div>
          <div className="skill-card"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" /><h3>MySQL</h3><div className="bar"><div className="fill mysql"></div></div><p>80%</p></div>
        </div>
      </motion.section>

      <motion.section id="projects" className="section" {...sectionAnim} >
        <h2>Projects</h2>
        <div className="cards">
          <div className="card"><h3>Adaptive Cyber Defense System</h3><p>Developed a cybersecurity-based web application using HTML, CSS, JavaScript, Java and Spring Boot to monitor threats, improve system protection and provide adaptive defense mechanisms.</p></div>
          <div className="card"><h3>Library Management System</h3><p>Designed and developed a library management application to manage books, issue records, return tracking and student details using Java, Spring Boot and database integration.</p></div>
          <div className="card"><h3>Invitation Card Website</h3><p>Developed a responsive invitation card and event showcase website for Zubizo Art Studio as a freelance project with modern UI design and customer-friendly layout.</p></div>
        </div>
      </motion.section>

      <motion.section id="education" className="section" {...sectionAnim} >
        <h2>Education</h2>
        <div className="cards">
          <div className="card"><h3>MSc Computer Science</h3><p>Bishop Heber College</p><span>2024 - 2026</span></div>
          <div className="card"><h3>BSc Computer Science</h3><p>Bishop Heber College</p><span>2021 - 2024</span></div>
        </div>
      </motion.section>

      <motion.section id="internship" className="section" {...sectionAnim} >
        <h2>Internship</h2>
        <div className="cards">
          <div className="card"><h3>Central Government Defence Company</h3><p>Learned Information Technology Center, PV Provision processes and SAP workflow management.</p><span>HEPF - High Energy Projectile Factory</span></div>
          <div className="card"><h3>Java Full Stack Development</h3><p>Worked on Java Full Stack Development using frontend technologies, backend APIs and database integration.</p><span>Zidio Development</span></div>
          <div className="card"><h3>Java Development Internship</h3><p>Worked on Java development concepts including object-oriented programming, backend logic and application development.</p><span>Cognifyz Technologies</span></div>
        </div>
      </motion.section>

      <motion.section id="certificate" className="section" {...sectionAnim} >
        <h2>Certifications</h2>
        <div className="cards">
          <div className="card"><h3>Legal Mate AI Project</h3><p>Participated in a hackathon project focused on developing an AI-powered legal assistance platform named Legal Mate AI.</p><span>Hackathon Certificate</span></div>
          <div className="card"><h3>AI for Beginners Course</h3><p>Completed foundational training in Artificial Intelligence concepts, machine learning basics and AI applications.</p><span>HP Life</span></div>
          <div className="card"><h3>MongoDB Course Certification</h3><p>Learned MongoDB database operations including CRUD functionality, schema design and NoSQL database management.</p><span>MongoDB Certification</span></div>
        </div>
      </motion.section>

      <motion.section id="contact" className="section contact" {...sectionAnim} >
        <h2>Contact</h2>
        <p className="contact-subtitle">
          Passionate about building modern web applications and solving real-world problems through code.
        </p>

        <div className="contact-grid">
          <a href="mailto:aakashseralathan28@gmail.com" className="contact-card">
            <div className="contact-icon email-icon"><img src="https://cdn-icons-png.flaticon.com/512/732/732200.png" alt="Email" /></div>
            <h3>Email</h3><p>aakashseralathan28@gmail.com</p>
          </a>

          <a href="https://www.linkedin.com/in/aakash-seralathan" target="_blank" className="contact-card">
            <div className="contact-icon linkedin-icon">in</div>
            <h3>LinkedIn</h3><p>in/aakash-seralathan</p>
          </a>

          <a href="https://github.com/Aakashseralathan" target="_blank" className="contact-card">
            <div className="contact-icon github-icon"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" /></div>
            <h3>GitHub</h3><p>Aakashseralathan</p>
          </a>
        </div>
      </motion.section>
    </div>
  );
}

export default App;