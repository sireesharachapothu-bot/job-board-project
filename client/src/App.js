
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Job Board</h2>

        <ul>
          <li>Home</li>
          <li>Jobs</li>
          <li>Companies</li>
          <li>Contact</li>
        </ul>

        <button>Login</button>
      </nav>

      <section className="hero">
        <div>
          <h1>Find Your Dream Job</h1>

          <p>
            Search thousands of jobs from top companies.
          </p>

          <button className="btn">
            Apply Now
          </button>
        </div>
      </section>
      <section className="search-section">
        <input
          type="text"
          placeholder="Job Title"
        />

        <input
          type="text"
          placeholder="Location"
        />

        <button>Search Job</button>
      </section>
      <section className="jobs">

        <h2>Featured Jobs</h2>

        <div className="job-container">

          <div className="job-card">
            <h3>Frontend Developer</h3>
            <p>Microsoft</p>
            <p>Hyderabad</p>
            <button>Apply</button>
          </div>

          <div className="job-card">
            <h3>Python Developer</h3>
            <p>Google</p>
            <p>Bangalore</p>
            <button>Apply</button>
          </div>

          <div className="job-card">
            <h3>Data Analyst</h3>
            <p>Amazon</p>
            <p>Chennai</p>
            <button>Apply</button>
          </div>

        </div>

      </section>
      <section className="companies">

        <h2>Top Companies</h2>

        <div className="company-container">

          <div className="company-card">
            <h3>Google</h3>
            <p>120 Open Jobs</p>
          </div>

          <div className="company-card">
            <h3>Microsoft</h3>
            <p>95 Open Jobs</p>
          </div>

          <div className="company-card">
            <h3>Amazon</h3>
            <p>110 Open Jobs</p>
          </div>

          <div className="company-card">
            <h3>Infosys</h3>
            <p>80 Open Jobs</p>
          </div>

        </div>

      </section>
      <footer className="footer">
        <h3>Job Board</h3>
        <p>© 2025 All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
