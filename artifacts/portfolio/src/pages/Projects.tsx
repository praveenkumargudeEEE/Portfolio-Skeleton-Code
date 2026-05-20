type Tag = { label: string; type: "web" | "iot" | "backend" };
type Project = {
  id: string;
  title: string;
  description: string;
  status: "live" | "wip";
  tags: Tag[];
  sourceLabel: string;
};

const webProjects: Project[] = [
  {
    id: "proj-1",
    title: "Accessible Portfolio System",
    description:
      "A static multi-page portfolio engineered to score 100 on Lighthouse Accessibility and SEO. Uses semantic HTML5, ARIA landmarks, keyboard navigation, and structured heading hierarchy throughout.",
    status: "live",
    tags: [
      { label: "HTML5", type: "web" },
      { label: "CSS3", type: "web" },
      { label: "WCAG 2.1 AA", type: "web" },
      { label: "ARIA", type: "web" },
    ],
    sourceLabel: "Accessible Portfolio System",
  },
  {
    id: "proj-2",
    title: "Component Audit Toolkit",
    description:
      "A lightweight JavaScript utility that programmatically scans DOM trees for missing ARIA attributes, broken label associations, and insufficient color contrast ratios, outputting a structured accessibility report.",
    status: "live",
    tags: [
      { label: "JavaScript", type: "web" },
      { label: "DOM API", type: "web" },
      { label: "WCAG", type: "web" },
    ],
    sourceLabel: "Component Audit Toolkit",
  },
  {
    id: "proj-3",
    title: "Keyboard Navigation Pattern Library",
    description:
      "An open-source reference library of accessible UI patterns — focus traps, roving tabindex menus, disclosure widgets, and combobox implementations — each with automated ARIA compliance tests.",
    status: "wip",
    tags: [
      { label: "HTML5", type: "web" },
      { label: "JavaScript", type: "web" },
      { label: "ARIA", type: "web" },
      { label: "Node.js", type: "backend" },
    ],
    sourceLabel: "Keyboard Navigation Pattern Library",
  },
];

const iotProjects: Project[] = [
  {
    id: "proj-4",
    title: "Smart Sensor Dashboard",
    description:
      "A real-time web dashboard that aggregates data from a network of ESP32 temperature, humidity, and air-quality sensors. Streams live readings via WebSocket and persists historical data for trend analysis.",
    status: "live",
    tags: [
      { label: "ESP32", type: "iot" },
      { label: "MQTT", type: "iot" },
      { label: "Node.js", type: "backend" },
      { label: "WebSocket", type: "web" },
    ],
    sourceLabel: "Smart Sensor Dashboard",
  },
  {
    id: "proj-5",
    title: "Automated Plant Irrigation System",
    description:
      "A microcontroller-based irrigation controller that uses capacitive soil-moisture sensors and a REST API to water plants on a schedule or threshold trigger. Includes a responsive web interface for remote monitoring and control.",
    status: "live",
    tags: [
      { label: "Arduino", type: "iot" },
      { label: "Sensors", type: "iot" },
      { label: "REST API", type: "backend" },
      { label: "HTML5", type: "web" },
    ],
    sourceLabel: "Automated Plant Irrigation System",
  },
  {
    id: "proj-6",
    title: "LoRa Mesh Sensor Network",
    description:
      "A long-range, low-power mesh network built on LoRa radio modules for outdoor environmental monitoring. Designed for deployments where Wi-Fi and cellular are unavailable, with a gateway that pushes data to a cloud time-series database.",
    status: "wip",
    tags: [
      { label: "LoRa", type: "iot" },
      { label: "ESP32", type: "iot" },
      { label: "MQTT", type: "backend" },
      { label: "InfluxDB", type: "backend" },
    ],
    sourceLabel: "LoRa Mesh Sensor Network",
  },
];

function StatusBadge({ status }: { status: "live" | "wip" }) {
  return (
    <span
      className={`project-status ${status}`}
      aria-label={`Project status: ${status === "live" ? "Live" : "Work in progress"}`}
    >
      {status === "live" ? "Live" : "WIP"}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const titleId = `${project.id}-title`;
  return (
    <li>
      <article className="project-card" aria-labelledby={titleId}>
        <div className="project-card-meta">
          <StatusBadge status={project.status} />
        </div>
        <h3 id={titleId}>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li key={tag.label} className={`tag-${tag.type}`}>{tag.label}</li>
          ))}
        </ul>
        <a
          href="#"
          className="project-link"
          aria-label={`View source code for ${project.sourceLabel}`}
        >
          View Source <span aria-hidden="true">↗</span>
        </a>
      </article>
    </li>
  );
}

export default function Projects() {
  return (
    <>
      <section aria-labelledby="page-heading" className="page-header">
        <h1 id="page-heading">Engineering &amp; IoT Projects</h1>
        <p>
          A curated selection of my work spanning accessible web applications, embedded IoT systems,
          and full-stack engineering solutions.
        </p>
      </section>

      <section className="projects-section" aria-labelledby="web-projects-heading">
        <h2 id="web-projects-heading">Web &amp; Accessibility Projects</h2>
        <ul className="project-grid" role="list">
          {webProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </ul>
      </section>

      <section className="projects-section" aria-labelledby="iot-projects-heading">
        <h2 id="iot-projects-heading">IoT &amp; Embedded Systems</h2>
        <ul className="project-grid" role="list">
          {iotProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </ul>
      </section>
    </>
  );
}
