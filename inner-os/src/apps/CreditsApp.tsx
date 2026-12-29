export default function CreditsApp() {
  return (
    <div className="credits-app">
      <h1 className="credits-title">Credits</h1>
      <section className="credits-card">
        <p className="credits-label">This portfolio</p>
        <p>This is Kasmya Bhatia's portfolio. The profile, projects, education and links have been adapted for this version.</p>
        <ul className="credits-list">
          <li><b>Portfolio</b> - profile, projects and skills</li>
          <li><b>Safari</b> - GitHub and LinkedIn shortcuts</li>
          <li><b>VS Code</b> - selected GitHub project summaries</li>
          <li><b>Terminal</b> - interactive portfolio commands</li>
        </ul>
        <p className="credits-tech">Three.js · React · TypeScript · Monaco Editor · webpack</p>
      </section>
      <section className="credits-card quiet">
        <p className="credits-label">Original work and attribution</p>
        <p>This website adapts an existing desktop-style portfolio created by Jevan Bhatti. The original project also credits Henry Heffernan, Mickael Boitte and Sean Nicolas for contributions to the 3D scene.</p>
        <p className="credits-small">Attribution is retained here. Verify the original project's licence and permissions before publishing a derivative version.</p>
      </section>
    </div>
  )
}
