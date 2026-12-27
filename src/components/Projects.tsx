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
        label: 'Sync instructions',
        alt: 'Terminal output showing three instruction files changing from update to up to date.',
        caption: 'I changed one rule in a demo repo. The status check flagged three files, and one sync updated all three.',
      },
      {
        src: '/screenshots/peerctx-scope.webp',
        label: 'Folder rules',
        alt: 'The peerctx where command lists the rules for the homelab folder above two global files.',
        caption: 'Inside the homelab folder, the agent picks up an extra rule to use demo data in public examples.',
      },
      {
        src: '/screenshots/peerctx-style.webp',
        label: 'C# formatting',
        alt: 'Two peerctx commands generate indentation and brace settings in an .editorconfig file.',
        caption: 'I picked four spaces and opening braces on a new line. The generated .editorconfig gives my C# editor the same rules.',
      },
      {
        src: '/screenshots/peerctx-docs.webp',
        label: 'Documentation',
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
        label: 'Dashboard',
        alt: 'Peerlab overview with an address conflict, four simulated hosts and a CPU graph.',
        caption: 'In this simulation, two devices claim the same address. Peerlab groups the evidence and opens a ticket for review.',
      },
      {
        src: '/screenshots/peerlab-tickets.webp',
        label: 'Incident tickets',
        alt: 'Five tickets with owners, priorities and statuses, including an open IP conflict.',
        caption: 'The address conflict is still open. I can see who’s investigating it and which incidents have already cleared.',
      },
      {
        src: '/screenshots/peerlab-temperature.webp',
        label: 'Host temperature',
        alt: 'Host temperature chart showing a jump past 80 °C and a list of guests.',
        caption: 'In the demo, a host crosses the temperature threshold. Its CPU history and guest list help narrow down where to look first.',
      },
      {
        src: '/screenshots/peerlab-storage.webp',
        label: 'Storage history',
        alt: 'A sawtooth chart of disk usage rising from about 69% to 73% over 30 days.',
        caption: 'The daily dips look reassuring in isolation. Zoom out to a month and it’s clear the disk is filling up.',
      },
      {
        src: '/screenshots/peerlab-backups.webp',
        label: 'Backup checks',
        alt: 'Backup history for virtual machines and containers, including retention and restore tests.',
        caption: 'Two guests have too few backups. The restore column also tells me which backups I’ve successfully tested.',
      },
    ],
  },
  {
    name: 'Thuis',
    image: 'thuis',
    description: 'I built a dashboard for Home Assistant around a 3D model of my house. Pick a room to dim the lights, adjust the heating or see what’s playing.',
    detail: 'I built a WebGL renderer for my house. The sun moves with the time of day, and the weather changes how the roof and garden look. The readings here are simulated.',
    stack: 'React / WebGL 2 / Home Assistant',
    screenshots: [
      {
        src: '/screenshots/thuis-winter.webp',
        label: '3D winter render',
        alt: 'A 3D view of a brick house at dusk with snow on the roof and warm light in the windows.',
        caption: 'I can simulate a snow shower to check how the light catches the roof tiles and solar panels at dusk.',
      },
      {
        src: '/screenshots/thuis-daylight.webp',
        label: '3D dashboard',
        alt: 'The same house in daylight, with floor controls on the left and Home Assistant shortcuts on the right.',
        caption: 'In the dashboard I can rotate the house, zoom in and pick a floor to see the controls for its rooms.',
      },
      {
        src: '/screenshots/thuis-heating-zones.webp',
        label: 'Heating zones',
        alt: 'Six heating zones with current and target temperatures and a temporary setting for the living area.',
        caption: 'The kitchen, dining room and living room share one heating zone. Here I’ve picked 21.5 °C for the next 90 minutes.',
      },
      {
        src: '/screenshots/thuis-room-lights.webp',
        label: 'Room lighting',
        alt: 'Five rooms with lights on, plus dimmers and individual bulb switches for the living room.',
        caption: 'I can filter the list to rooms where lights are on, dim a whole floor or switch off one lamp by the sofa.',
      },
      {
        src: '/screenshots/thuis-media.webp',
        label: 'Multiroom audio',
        alt: 'A media player with a group volume slider and separate controls for two speakers.',
        caption: 'The dining room speaker and a portable speaker are playing together. I can turn one down without changing the other.',
      },
      {
        src: '/screenshots/thuis-energy.webp',
        label: 'Energy use',
        alt: 'The last 15 minutes of power demand alongside seven days of energy use and estimated costs.',
        caption: 'The solar panels are producing more than the house needs. The weekly view shows how much power went back to the grid.',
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
      <a className="github-link" href="https://github.com/ThomasPeire?tab=repositories" data-umami-event="GitHub">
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
              <button type="button">
                {project.name}
                <span><Images size={17} aria-hidden="true" /> {project.screenshots.length} screenshots</span>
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
          <a href={href} data-umami-event="GitHub" data-umami-event-project={name}>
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
