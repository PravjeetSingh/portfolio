
function Projects() {
  const projects = [
    { title: "Employee Productivity Tracker", desc: "Track tasks & analytics" },
    { title: "Event Connection Platform", desc: "AI matchmaking for events" },
    { title: "Gamify Wellness", desc: "Community yoga tracking app" },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
