import { ArrowDown, Download } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import profileImage from '../assets/profile.jpg'

function Hero() {
  return (
    <section id="home" className="hero-section">

      <div className="hero-grid">

        <div className="hero-content">

          <div className="status">
            <span className="status-dot"></span>
            Available for IT Support opportunities
          </div>

          <p className="hero-label">
            IT SUPPORT SPECIALIST
          </p>

          <h1>
            Muhammad Umer
            <span>Akhtar</span>
          </h1>

          <h2>
            Help Desk · Desktop Support · Technical Support
          </h2>

          <p className="hero-description">
            I troubleshoot technical problems, support users, and build
            practical tools using Windows, Linux, PowerShell, Networking,
            Python, and GitHub.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="button primary-button">
              View Projects
              <ArrowDown size={18} />
            </a>

            <a
              href="/Muhammad-Umer-Akhtar-CV.pdf"
              className="button secondary-button"
              download
            >
              Download CV
              <Download size={18} />
            </a>

            <a
              href="https://github.com/Umerakhtar"
              className="button icon-button"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

          </div>

        </div>

        <div className="hero-visual">

          <div className="profile-card">

            <img
              src={profileImage}
              alt="Muhammad Umer Akhtar"
              className="profile-image"
            />

            <div className="profile-info">
              <strong>Muhammad Umer Akhtar</strong>
              <span>IT Support Specialist</span>
            </div>

          </div>

          <div className="hero-terminal">

            <div className="terminal-header">

              <div className="terminal-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>umer@portfolio:~</span>

            </div>

            <div className="terminal-body">

              <p>
                <span className="terminal-green">$</span> whoami
              </p>

              <p className="terminal-output">
                Muhammad Umer Akhtar
              </p>

              <p>
                <span className="terminal-green">$</span> role
              </p>

              <p className="terminal-output">
                IT Support Specialist
              </p>

              <p>
                <span className="terminal-green">$</span> skills
              </p>

              <p className="terminal-output">
                Windows · Linux · PowerShell · Python
              </p>

              <p>
                <span className="terminal-green">$</span> status
              </p>

              <p className="terminal-output">
                Ready to troubleshoot<span className="cursor">_</span>
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero