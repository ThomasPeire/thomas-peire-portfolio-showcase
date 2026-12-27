import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    name: 'peerctx',
    image: 'peerctx',
    href: 'https://peerctx.thomaspeire.be/',
    description: 'I keep my rules and skills in one Git repo. A single command syncs them across Claude Code, Codex and Antigravity.',
    stack: 'Rust / Git / CLI',
  },
  {
    name: '.NET Aspire demo',
    image: 'aspire',
    href: 'https://github.com/ThomasPeire/aspire-demo/blob/main/AspireMigrationDemoGuide.md',
    description: 'I moved a .NET app from Docker Compose to Aspire. This walkthrough shows how to start the database, run migrations and bring the API online in order.',
    stack: 'C# / Aspire / PostgreSQL',
  },
  {
    name: 'Semantic Kernel lab',
    image: 'kernel',
    href: 'https://github.com/ThomasPeire/semantickernel_playground',
    description: 'Can a chatbot look up unpaid invoices and draft a reminder? I connected C# functions to prompts to try it out.',
    stack: 'C# / Semantic Kernel / OpenAI',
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
      {projects.map(({ name, href, image, description, stack }) => (
        <li key={image}>
          <div className="project-art">
            <img src={`/projects/${image}.webp`} alt="" width="900" height="600" />
          </div>
          <h3>
            <a href={href}>
              {name} <ArrowUpRight size={23} aria-hidden="true" />
            </a>
          </h3>
          <p>{description}</p>
          <span className="mono">{stack}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
