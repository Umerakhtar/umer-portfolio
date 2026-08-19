function Footer() {
  return (
    <footer>

      <div className="footer-container">

        <div>
          <strong>Muhammad Umer Akhtar</strong>
          <p>IT Support Specialist</p>
        </div>

        <p>
          © {new Date().getFullYear()} Muhammad Umer Akhtar
        </p>

        <p>
          Built with React + Vite
        </p>

      </div>

    </footer>
  )
}

export default Footer