import { Monitor, Network, Terminal, Wrench } from 'lucide-react'

function About() {
  const areas = [
    {
      icon: Monitor,
      title: 'Desktop Support',
      text: 'Windows troubleshooting, system configuration, software and hardware support.'
    },
    {
      icon: Network,
      title: 'Networking',
      text: 'DNS, DHCP, TCP/IP, connectivity troubleshooting and network diagnostics.'
    },
    {
      icon: Terminal,
      title: 'PowerShell & Python',
      text: 'Building scripts and practical tools to automate repetitive IT tasks.'
    },
    {
      icon: Wrench,
      title: 'Problem Solving',
      text: 'Breaking technical problems down and finding practical solutions.'
    }
  ]

  return (
    <section id="about" className="section">

      <div className="container">

        <div className="section-heading">
          <p className="section-label">ABOUT ME</p>
          <h2>Technology is only useful when it solves problems.</h2>
        </div>

        <div className="about-layout">

          <div className="about-text">
            <p>
              I am an IT Support professional focused on developing practical
              technical skills and solving real-world technology problems.
            </p>

            <p>
              My interests include Windows administration, Linux,
              networking, PowerShell, Python automation, and technical
              troubleshooting.
            </p>

            <p>
              I believe the best way to learn IT is by actually building,
              troubleshooting, and documenting things — which is why I create
              practical projects alongside my studies.
            </p>
          </div>

          <div className="about-grid">

            {areas.map((area) => {
              const Icon = area.icon

              return (
                <div className="about-card" key={area.title}>
                  <Icon size={24} />
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              )
            })}

          </div>

        </div>

      </div>

    </section>
  )
}

export default About