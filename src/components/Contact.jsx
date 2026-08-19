import { Mail, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <div className="container contact-container">

        <p className="section-label">CONTACT</p>

        <h2>Let's connect.</h2>

        <p>
          I'm interested in IT Support, Help Desk and Desktop Support
          opportunities. Feel free to connect with me or explore my work.
        </p>

        <div className="contact-links">

          <a
            href="https://www.linkedin.com/in/muhammad-umer-akhtar-7ba157363/"
            target="_blank"
            rel="noreferrer"
            className="contact-button"
          >
            <FaLinkedin size={20} />
            LinkedIn
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/Umerakhtar"
            target="_blank"
            rel="noreferrer"
            className="contact-button"
          >
            <FaGithub size={20} />
            GitHub
            <ArrowUpRight size={17} />
          </a>

          <a
            href="mailto:umerakhter.286@gmail.com"
            className="contact-button"
          >
            <Mail size={20} />
            Email
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact