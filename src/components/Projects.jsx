import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

function Projects() {
  return (
    <section id="projects" className="section">

      <div className="container">

        <div className="section-heading">
          <p className="section-label">PROJECTS</p>
          <h2>Things I've built.</h2>
          <p>
            Practical projects designed to strengthen my IT support,
            troubleshooting, scripting and automation skills.
          </p>
        </div>

        <div className="projects-grid">

          <article className="project-card featured">

            <div className="project-top">
              <span className="project-number">01</span>

              <a
                href="https://github.com/Umerakhtar/Windows-IT-Support-Toolkit"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={20} />
              </a>
            </div>

            <h3>Windows IT Support Toolkit</h3>

            <p>
              A PowerShell-based toolkit designed to assist with common
              Windows troubleshooting and support tasks.
            </p>

            <ul>
              <li>System information</li>
              <li>Disk space checks</li>
              <li>Network diagnostics</li>
              <li>Internet connectivity testing</li>
              <li>DNS troubleshooting</li>
              <li>Windows service management</li>
              <li>PC health reporting</li>
            </ul>

            <div className="project-footer">

              <div className="project-tags">
                <span>PowerShell</span>
                <span>Windows</span>
                <span>IT Support</span>
              </div>

              <a
                href="https://github.com/Umerakhtar/Windows-IT-Support-Toolkit"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={18} />
                GitHub
              </a>

            </div>

          </article>


          <article className="project-card">

            <div className="project-top">
              <span className="project-number">02</span>
              <span className="project-status">IN DEVELOPMENT</span>
            </div>

            <h3>Python Help Desk Toolkit</h3>

            <p>
              A Python desktop application for system information,
              CPU/RAM monitoring, connectivity tests, network commands
              and support report generation.
            </p>

            <div className="project-tags">
              <span>Python</span>
              <span>Automation</span>
              <span>Networking</span>
            </div>

          </article>


          <article className="project-card">

            <div className="project-top">
              <span className="project-number">03</span>
              <span className="project-status">COMING SOON</span>
            </div>

            <h3>More IT Projects</h3>

            <p>
              Future projects covering Linux, networking, automation,
              system administration and technical support.
            </p>

            <div className="project-tags">
              <span>Linux</span>
              <span>Networking</span>
              <span>Automation</span>
            </div>

          </article>

        </div>

      </div>

    </section>
  )
}

export default Projects