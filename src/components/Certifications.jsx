import { Award, GraduationCap } from 'lucide-react'

function Certifications() {
  return (
    <section id="certifications" className="section">

      <div className="container">

        <div className="section-heading">
          <p className="section-label">EDUCATION & CERTIFICATIONS</p>
          <h2>Always learning.</h2>
        </div>

        <div className="certifications">

          <div className="certification">
            <Award size={25} />

            <div>
              <h3>Google IT Support Professional Certificate</h3>
              <p>Coursera · Completed January 2026</p>
            </div>
          </div>

          <div className="certification">
            <GraduationCap size={25} />

            <div>
              <h3>Intermediate in Computer Science (ICS)</h3>
              <p>Computer Science background</p>
            </div>
          </div>

          <div className="certification">
            <GraduationCap size={25} />

            <div>
              <h3>B.Com</h3>
              <p>Allama Iqbal Open University · In Progress</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Certifications