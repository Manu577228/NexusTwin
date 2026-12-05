import GraphDashboard from
  '../features/graph/GraphDashboard';

export default function App() {
  return (
    <main className="mission-control">
      <header className="brand">
        <div className="logo">N</div>
        <div>
          <h1>NEXUSTWIN</h1>
          <p>Organizational Resilience Intelligence</p>
        </div>
      </header>

      <section className="hero compact-hero">
        <span className="eyebrow">
          MISSION CONTROL / DEVELOPMENT
        </span>
        <h2>Break the simulation.<br />
          Not the organization.
        </h2>
      </section>

      <GraphDashboard />
    </main>
  );
}
