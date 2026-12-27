import { Images } from 'lucide-react';
import ProjectGallery, { type Project } from './ProjectGallery';

const homelab: Project = {
  name: 'Inside my homelab',
  description: 'Four machines, one Git repo. I use Ansible to configure Proxmox, OpenTofu to create the virtual machines and Flux to deploy apps to Kubernetes.',
  detail: 'I built interactive diagrams to trace a deployment, follow a request and test what would happen if a host went offline. The network addresses here are examples.',
  stack: 'Proxmox / Ansible / OpenTofu / Talos / Flux',
  screenshots: [
    {
      src: '/screenshots/homelab.webp',
      label: 'Overview',
      alt: 'An interactive diagram in the lab documentation, with six layers from hardware to apps.',
      caption: 'I can open any layer to see what’s running there. The site builds this view from the same configuration that provisions the lab.',
    },
    {
      src: '/screenshots/homelab-setup.webp',
      label: 'Initial setup',
      alt: 'Diagram showing how OpenTofu sets up Garage before the other infrastructure can store its state there.',
      caption: 'Where does the storage service keep its own setup data? I keep that first state file encrypted in Git. Garage holds the rest.',
    },
    {
      src: '/screenshots/homelab-gitops.webp',
      label: 'GitOps workflow',
      alt: 'Step three of a deployment highlights the handoff from Forgejo to a runner.',
      caption: 'I can step through a deployment from the first Git push. Here, Forgejo hands the infrastructure changes to a runner.',
    },
    {
      src: '/screenshots/homelab-traffic.webp',
      label: 'Request path',
      alt: 'Diagram tracing an HTTPS request from a laptop to the gateway and Envoy in Kubernetes.',
      caption: 'Opening the documentation takes seven steps in this diagram. Here the request reaches Envoy, which handles HTTPS.',
    },
    {
      src: '/screenshots/homelab-outage.webp',
      label: 'Outage simulation',
      alt: 'Two simulated hosts are offline, leaving Proxmox and etcd with one vote out of three.',
      caption: 'With two hosts offline, running workloads on the surviving nodes can keep going, but the cluster can’t schedule new ones.',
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
        <button type="button" className="lab-preview" aria-label={`View ${homelab.screenshots.length} screenshots of my homelab`}>
          <img src={overview.src} alt={overview.alt} width="1420" height="780" />
          <span><Images size={17} aria-hidden="true" /> {homelab.screenshots.length} screenshots</span>
        </button>
      </ProjectGallery>
    </section>
  );
}
