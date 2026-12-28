import { useTranslate, type Translate } from '@/lib/language';
import { Images } from 'lucide-react';
import ProjectGallery, { type Project } from './ProjectGallery';

const getHomelab = (t: Translate) => ({
  name: 'Inside my homelab', // Keep the existing analytics identifier.
  title: t('Inside the homelab', 'Het homelab in kaart'),
  description: t(
    'Three mini PCs and a laptop run the homelab. Ansible configures Proxmox, OpenTofu creates the virtual machines and Flux deploys apps to Kubernetes.',
    'Het homelab draait op drie mini-pc’s en een laptop. Ansible configureert Proxmox, OpenTofu maakt de virtuele machines aan en Flux rolt apps uit op Kubernetes.',
  ),
  detail: t(
    'Interactive diagrams trace a deployment from a Git push to Kubernetes and follow a web request from a laptop to the server. The examples use fictional network addresses.',
    'Interactieve schema’s tonen hoe een wijziging vanuit Git in Kubernetes terechtkomt en welke weg een webverzoek aflegt van laptop tot server. De netwerkadressen zijn fictief.',
  ),
  stack: 'Proxmox / Ansible / OpenTofu / Talos / Flux',
  screenshots: [
    {
      src: '/screenshots/homelab.webp',
      label: 'Overview',
      labelNl: 'Overzicht',
      alt: t(
        'An interactive diagram of the homelab with six layers from hardware to apps.',
        'Een interactief schema van het homelab met zes lagen, van hardware tot apps.',
      ),
      caption: t(
        'The Talos layer shows how the four virtual machines divide the work. Three manage the Kubernetes cluster and the fourth runs applications.',
        'De Talos-laag toont hoe de vier virtuele machines het werk verdelen. Drie beheren het Kubernetes-cluster en de vierde draait de apps.',
      ),
    },
    {
      src: '/screenshots/homelab-setup.webp',
      label: 'Initial setup',
      labelNl: 'Eerste installatie',
      alt: t(
        'Diagram showing how OpenTofu sets up Garage before the other infrastructure can store its state there.',
        'Het schema toont hoe OpenTofu eerst Garage opzet, zodat de rest van de infrastructuur er zijn status kan bewaren.',
      ),
      caption: t(
        'OpenTofu sets up Garage first. Git holds the encrypted state file for Garage itself. Garage stores the remaining state files.',
        'OpenTofu zet eerst de opslagdienst Garage op. Het statebestand van Garage zelf staat versleuteld in Git. De overige statebestanden staan in Garage.',
      ),
    },
    {
      src: '/screenshots/homelab-gitops.webp',
      label: 'GitOps workflow',
      labelNl: 'GitOps in de praktijk',
      alt: t(
        'Step three of a deployment highlights the handoff from Forgejo to a runner.',
        'In de derde stap van de uitrol geeft Forgejo het werk door aan een runner.',
      ),
      caption: t(
        'A push to Forgejo starts the deployment. The diagram highlights each step as the changes move from the repository to the cluster.',
        'Een push naar Forgejo start de uitrol. Het schema toont stap voor stap hoe de wijzigingen vanuit de repo in het cluster terechtkomen.',
      ),
    },
    {
      src: '/screenshots/homelab-traffic.webp',
      label: 'Request path',
      labelNl: 'Netwerkverkeer',
      alt: t(
        'Diagram tracing an HTTPS request from a laptop to the gateway and Envoy in Kubernetes.',
        'Een schema volgt een HTTPS-verzoek van een laptop tot bij de gateway en Envoy in Kubernetes.',
      ),
      caption: t(
        'The diagram follows a request for the documentation in seven steps. At step four, Envoy handles the HTTPS connection.',
        'Het schema volgt in zeven stappen een verzoek om de documentatie te openen. In stap vier handelt Envoy de HTTPS-verbinding af.',
      ),
    },
    {
      src: '/screenshots/homelab-outage.webp',
      label: 'Outage simulation',
      labelNl: 'Uitval simuleren',
      alt: t(
        'Two simulated hosts are offline, leaving Proxmox and etcd with one vote out of three.',
        'In deze simulatie vallen twee hosts uit. Proxmox en etcd houden elk één van de drie stemmen over.',
      ),
      caption: t(
        'With two hosts offline, existing workloads can keep running on the remaining machines. The cluster loses the quorum it needs to schedule new ones.',
        'Als twee hosts uitvallen, kunnen bestaande workloads op de andere machines blijven draaien. Het cluster mist dan het quorum om nieuwe workloads in te plannen.',
      ),
    },
  ],
} satisfies Project);

export default function Homelab() {
  const t = useTranslate();
  const homelab = getHomelab(t);
  const [overview] = homelab.screenshots;
  return (
    <section id="homelab" className="portfolio-section homelab" aria-labelledby="lab-title">
      <div>
        <h2 id="lab-title">{homelab.title}</h2>
        <p>{homelab.description}</p>
        <p>{t(
          'The documentation site builds an interactive map from the same Git repository that defines the infrastructure. An outage simulator shows which services stay online if a machine fails.',
          'De documentatiesite maakt een interactieve kaart op basis van de infrastructuurcode in Git. Een simulator toont welke diensten bereikbaar blijven als een machine uitvalt.',
        )}</p>
        <span className="mono">{homelab.stack}</span>
      </div>
      <ProjectGallery project={homelab}>
        <button
          type="button"
          className="lab-preview"
          aria-label={t(
            `View ${homelab.screenshots.length} screenshots of the homelab`,
            `Bekijk de ${homelab.screenshots.length} screenshots van het homelab`,
          )}
        >
          <img
            loading="lazy"
            src={overview.src}
            srcSet={`/previews${overview.src} 800w, ${overview.src} 1420w`}
            sizes="(max-width: 740px) 88vw, (max-width: 1400px) 45vw, 580px"
            alt={overview.alt}
            width="1420"
            height="780"
          />
          <span><Images size={17} aria-hidden="true" /> {homelab.screenshots.length} screenshots</span>
        </button>
      </ProjectGallery>
    </section>
  );
}
