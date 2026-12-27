import { Maximize2 } from 'lucide-react';
import ProjectGallery, { type Project } from './ProjectGallery';

const homelab: Project = {
  name: 'Inside my homelab',
  description: 'Four machines, one Git repo. I use Ansible to configure Proxmox, OpenTofu to create the virtual machines and Flux to deploy apps to Kubernetes.',
  detail: 'The diagram follows the stack from the physical hosts up to the apps. I can open a layer to see the components I’ve deployed there.',
  stack: 'Proxmox / Ansible / OpenTofu / Talos / Flux',
  screenshots: [
    {
      src: '/screenshots/homelab.webp',
      alt: 'An interactive diagram in the lab documentation, with six layers from hardware to apps.',
      caption: 'The documentation site builds this view from the same configuration I use to provision the lab. Network addresses are examples.',
    },
  ],
};

export default function Homelab() {
  const [overview] = homelab.screenshots;
  return (
    <section id="homelab" className="portfolio-section homelab" aria-labelledby="lab-title">
      <div>
        <h2 id="lab-title">{homelab.name}</h2>
        <p>{homelab.description}</p>
        <p>
          I also built a documentation site that reads the configuration and draws the diagrams.
          When I move a service, the next build updates the map. I can even simulate losing
          a host to see which services would go down with it.
        </p>
        <span className="mono">{homelab.stack}</span>
      </div>
      <ProjectGallery project={homelab}>
        <button type="button" className="lab-preview" aria-label="Enlarge homelab screenshot">
          <img src={overview.src} alt={overview.alt} width="1420" height="780" />
          <Maximize2 size={18} aria-hidden="true" />
        </button>
      </ProjectGallery>
    </section>
  );
}
