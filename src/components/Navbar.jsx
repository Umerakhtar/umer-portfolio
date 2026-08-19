import { FileText } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="logo">
          Muhammad Umer Akhtar
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-socials">

          <a
            href="https://www.linkedin.com/in/muhammad-umer-akhtar-7ba157363/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={17} />
          </a>

          <a
            href="https://github.com/Umerakhtar"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={17} />
          </a>

          <a
            href="/Muhammad-Umer-Akhtar-CV.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label="View CV"
          >
            <FileText size={17} />
          </a>

        </div>

      </div>
    </nav>
  )
}

export default Navbar