import { ArrowUpRight, Images } from 'lucide-react';
import ProjectGallery, { type Project } from './ProjectGallery';

const projects: (Project & { image: string })[] = [
  {
    name: 'peerctx',
    image: 'peerctx',
    description: 'I built a Rust CLI so I can write a coding rule once and share it across Codex, Claude Code and Antigravity on different machines.',
    detail: 'I keep my instructions and skills in a private Git repo. The CLI picks the rules for each machine and project, then writes the files each agent reads.',
    stack: 'Rust / Git / CLI',
    screenshots: [
      {
        src: '/screenshots/peerctx-terminal.webp',
        alt: 'Terminal output showing three instruction files changing from update to up to date.',
        caption: 'I changed one rule in a demo repo. Running peerctx status showed which files would change, then peerctx sync updated all three.',
      },
      {
        src: '/screenshots/peerctx-docs.webp',
        alt: 'The peerctx documentation shows a stack of rules from global to team level.',
        caption: 'I can keep general preferences on every machine and limit project rules to the repo where they apply.',
      },
    ],
    links: [
      { label: 'Read the docs', href: 'https://peerctx.thomaspeire.be/' },
      { label: 'View on GitHub', href: 'https://github.com/ThomasPeire/peerctx' },
    ],
  },
  {
    name: 'Peerlab',
    image: 'peerlab',
    description: 'When a server starts running hot, I want to know what changed. Peerlab brings Proxmox hosts, Kubernetes workloads and incidents into one dashboard.',
    detail: 'I use SignalR to stream readings from a .NET service to React. I can replay failures offline to test how the dashboard handles gaps and recovery.',
    stack: '.NET / React / SignalR',
    screenshots: [
      {
        src: '/screenshots/peerlab-dashboard.webp',
        alt: 'Peerlab overview with an address conflict, four simulated hosts and a CPU graph.',
        caption: 'In this simulation, two devices claim the same address. Peerlab groups the evidence and opens a ticket for review.',
      },
      {
        src: '/screenshots/peerlab-temperature.webp',
        alt: 'Host temperature chart showing a jump past 80 °C and a list of guests.',
        caption: 'In the demo, a host crosses the temperature threshold. Its CPU history and guest list help narrow down where to look first.',
      },
    ],
  },
  {
    name: 'Thuis',
    image: 'thuis',
    description: 'I built a dashboard for Home Assistant around a 3D model of my house. Pick a room to dim the lights, adjust the heating or see what’s playing.',
    detail: 'Thuis means “at home” in Dutch. These two screens show how I grouped controls by room, using sample data from the dashboard prototype.',
    stack: 'React / Three.js / Home Assistant',
    screenshots: [
      {
        src: '/screenshots/thuis-climate.webp',
        alt: 'Room temperatures, humidity and a 24-hour temperature graph in the Thuis demo.',
        caption: 'The living room is still just below its target. The last 24 hours show how quickly it’s warming up.',
      },
      {
        src: '/screenshots/thuis-lights.webp',
        alt: 'Demo lighting controls with a room list, dimmer and individual lamps.',
        caption: 'I can switch off a whole floor, dim a group or pick out a single lamp without leaving the room view.',
      },
    ],
  },
];

const experiments = [
  {
    name: '.NET Aspire demo',
    href: 'https://github.com/ThomasPeire/aspire-demo/blob/main/AspireMigrationDemoGuide.md',
    description: 'Moving a .NET app from Docker Compose to Aspire, one service at a time.',
  },
  {
    name: 'Semantic Kernel lab',
    href: 'https://github.com/ThomasPeire/semantickernel_playground',
    description: 'Connecting a chatbot to C# functions to find unpaid invoices and draft reminders.',
  },
];

const Projects = () => (
  <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
    <div className="section-heading">
      <h2 id="projects-title">Selected projects</h2>
      <a className="github-link" href="https://github.com/ThomasPeire?tab=repositories">
        More on GitHub <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
    <ul className="project-grid">
      {projects.map(project => (
        <li key={project.name}>
          <div className="project-art">
            <img src={`/projects/${project.image}.webp`} alt="" width="900" height="600" />
          </div>
          <h3>
            <ProjectGallery project={project}>
              <button type="button" aria-label={`View ${project.name} screenshots`}>
                {project.name}
                <span><Images size={17} aria-hidden="true" /> Screenshots</span>
              </button>
            </ProjectGallery>
          </h3>
          <p>{project.description}</p>
          <span className="mono">{project.stack}</span>
        </li>
      ))}
    </ul>
    <ul className="experiments">
      {experiments.map(({ name, href, description }) => (
        <li key={name}>
          <a href={href}>
            <strong>{name}</strong>
            <span>{description}</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
