export default function CreditsApp() {
  return (
    <div className="credits-app">
      <h1 className="credits-title">Credits</h1>

      <section className="credits-card">
        <p className="credits-label">This version</p>
        <p>
          I built this whole desktop from scratch. Here&rsquo;s what&rsquo;s on it:
        </p>
        <ul className="credits-list">
          <li><b>My Portfolio</b> - where you can learn about me and my work</li>
          <li><b>Safari</b> - where you can search</li>
          <li><b>VS Code</b> - actual code from projects like RED SEA and SPEAR</li>
          <li><b>Terminal</b> - a real-life terminal (type <b>help</b>)</li>
          <li><b>Credits</b> - who built this website and how</li>
        </ul>
        <p>
          I also restyled the 3D room around it, turning the computer pink and putting my own
          resume on the desk. Every word on this site is mine.
        </p>
        <p className="credits-tech">
          Three.js · React · TypeScript · Vite · Monaco Editor · webpack
        </p>
      </section>

      <section className="credits-card quiet">
        <p className="credits-label">Built on</p>
        <p>
          The 3D scene began as <b>Henry Heffernan</b>&rsquo;s open source
          portfolio, released under the MIT licence. The Three.js application,
          the shaders and the camera system are his.
        </p>
        <ul className="credits-list">
          <li><b>Mickael Boitte</b>, computer model</li>
          <li><b>Sean Nicolas</b>, environment models</li>
          <li><b>Henry Heffernan</b>, texturing and UVs</li>
        </ul>
        <p className="credits-small">Copyright 2024 Henry Heffernan</p>
        <p className="credits-small">
          Thank you for open sourcing it. This site would not exist otherwise.
        </p>
      </section>
    </div>
  )
}
