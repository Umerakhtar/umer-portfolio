import {
  Monitor,
  Terminal,
  Network,
  Code2,
  GitBranch,
  Server
} from 'lucide-react'

function Skills() {
  const skills = [
    {
      icon: Monitor,
      title: 'Windows',
      description: 'Windows 10/11, troubleshooting, system administration'
    },
    {
      icon: Terminal,
      title: 'Linux',
      description: 'Linux fundamentals, terminal, WSL and system commands'
    },
    {
      icon: Network,
      title: 'Networking',
      description: 'TCP/IP, DNS, DHCP, IP configuration and connectivity'
    },
    {
      icon: Code2,
      title: 'PowerShell',
      description: 'Automation, system administration and troubleshooting'
    },
    {
      icon: Code2,
      title: 'Python',
      description: 'Scripting, automation and IT support applications'
    },
    {
      icon: GitBranch,
      title: 'Git & GitHub',
      description: 'Version control, repositories and project documentation'
    },
    {
      icon: Server,
      title: 'IT Support',
      description: 'Help desk, desktop support and technical troubleshooting'
    }
  ]

  return (
    <section id="skills" className="section section-alt">

      <div className="container">

        <div className="section-heading">
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2>My technical toolbox.</h2>
        </div>

        <div className="skills-grid">

          {skills.map((skill) => {
            const Icon = skill.icon

            return (
              <div className="skill-card" key={skill.title}>
                <Icon size={25} />
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Skills