import { useTranslate, type Translate } from '@/lib/language';
import { ArrowUpRight, Images } from 'lucide-react';
import ProjectGallery, { type Project } from './ProjectGallery';

const getProjects = (t: Translate): (Project & { image: string })[] => [
  {
    name: 'peerctx',
    image: 'peerctx',
    description: t(
      'One command syncs instructions and skills for Codex, Claude Code and Antigravity from a single Git repo. The rules can vary by project and machine.',
      'Met één commando krijgen Codex, Claude Code en Antigravity hun instructies en skills uit dezelfde Git-repo. De regels kunnen per project en machine verschillen.',
    ),
    detail: t(
      'The Rust CLI combines general preferences with rules for the current machine, folder and project. It writes the result to the files each agent reads, such as AGENTS.md and CLAUDE.md.',
      'De CLI in Rust combineert algemene voorkeuren met regels per machine, map en project. Elke agent krijgt die instructies in het juiste bestand, zoals AGENTS.md of CLAUDE.md.',
    ),
    stack: 'Rust / Git / CLI',
    screenshots: [
      {
        src: '/screenshots/peerctx-terminal.webp',
        label: 'Sync instructions',
        labelNl: 'Instructies synchroniseren',
        alt: t(
          'Terminal output showing three instruction files changing from update to up to date.',
          'In de terminal verandert de status van drie instructiebestanden van ‘update’ naar ‘up to date’.',
        ),
        caption: t(
          'One rule changed in the demo repo. Running peerctx sync updates all three files that use it.',
          'Na één wijziging in de testrepo werkt het commando peerctx sync drie instructiebestanden tegelijk bij.',
        ),
      },
      {
        src: '/screenshots/peerctx-scope.webp',
        label: 'Folder rules',
        labelNl: 'Regels per map',
        alt: t(
          'The peerctx where command lists the rules for the homelab folder above two global files.',
          'Het commando peerctx where toont de regels voor de homelabmap boven twee globale bestanden.',
        ),
        caption: t(
          'A rule specific to the homelab folder tells the agent to use demo data in public examples.',
          'Een extra regel in de homelabmap schrijft voor dat de agent in publieke voorbeelden demodata gebruikt.',
        ),
      },
      {
        src: '/screenshots/peerctx-style.webp',
        label: 'C# formatting',
        labelNl: 'Opmaak van C#',
        alt: t(
          'Two peerctx commands generate indentation and brace settings in an .editorconfig file.',
          'Twee peerctx-commando’s leggen in .editorconfig vast hoe de editor code inspringt en accolades plaatst.',
        ),
        caption: t(
          'The generated .editorconfig tells the C# editor to indent with four spaces and put opening braces on a new line.',
          'Met deze .editorconfig springt de C#-editor in met vier spaties en zet hij openingsaccolades op een nieuwe regel.',
        ),
      },
      {
        src: '/screenshots/peerctx-docs.webp',
        label: 'Documentation',
        labelNl: 'Documentatie',
        alt: t(
          'The peerctx documentation shows a stack of rules from global to team level.',
          'De documentatie van peerctx toont hoe de regels van het globale niveau tot op teamniveau samenkomen.',
        ),
        caption: t(
          'General preferences apply on every machine. A team can add its own conventions for a specific repository.',
          'Algemene voorkeuren gelden op elke machine. Een team kan daar voor één repo eigen afspraken aan toevoegen.',
        ),
      },
    ],
    links: [
      { label: 'Read the docs', labelNl: 'Lees de documentatie', href: 'https://peerctx.thomaspeire.be/' },
      { label: 'View on GitHub', labelNl: 'Bekijk op GitHub', href: 'https://github.com/ThomasPeire/peerctx' },
    ],
  },
  {
    name: 'Peerlab',
    image: 'peerlab',
    description: t(
      'Peerlab monitors Proxmox and Kubernetes. When a host runs hot, the dashboard shows which virtual machines and containers use the most CPU.',
      'Peerlab bewaakt Proxmox en Kubernetes. Als een host te warm wordt, toont het dashboard welke virtuele machines en containers de CPU het zwaarst belasten.',
    ),
    detail: t(
      'A .NET service streams readings to the React dashboard over SignalR. Offline simulations replay outages to test how the dashboard handles missing data and recovery.',
      'Een .NET-service stuurt via SignalR live meetwaarden naar het React-dashboard. Een offline simulatie laat zien hoe het dashboard reageert als de metingen wegvallen en weer binnenkomen.',
    ),
    stack: '.NET / React / SignalR',
    screenshots: [
      {
        src: '/screenshots/peerlab-dashboard.webp',
        label: 'Dashboard',
        labelNl: 'Dashboard',
        alt: t(
          'Peerlab overview with an address conflict, four simulated hosts and a CPU graph.',
          'Peerlab toont een IP-conflict, vier gesimuleerde hosts en een grafiek van het CPU-gebruik.',
        ),
        caption: t(
          'In this simulation, a camera and a doorbell claim the same IP address. Peerlab opens a ticket for the conflict.',
          'In deze simulatie gebruiken een camera en een deurbel hetzelfde IP-adres. Peerlab maakt een ticket aan voor het conflict.',
        ),
      },
      {
        src: '/screenshots/peerlab-tickets.webp',
        label: 'Incident tickets',
        labelNl: 'Incidenten',
        alt: t(
          'Five tickets with owners, priorities and statuses, including an open IP conflict.',
          'Vijf tickets met verantwoordelijke, prioriteit en status, waaronder een openstaand IP-conflict.',
        ),
        caption: t(
          'The IP conflict is still open, the CPU spike is under investigation and the DNS issue is resolved.',
          'Het IP-conflict staat nog open, het onderzoek naar de CPU-piek loopt en de DNS-storing is opgelost.',
        ),
      },
      {
        src: '/screenshots/peerlab-temperature.webp',
        label: 'Host temperature',
        labelNl: 'Temperatuur per host',
        alt: t(
          'Host temperature chart showing a jump past 80 °C and a list of guests.',
          'De temperatuur van een host stijgt tot boven 80 °C. Onder de grafiek staan de actieve virtuele machines en containers.',
        ),
        caption: t(
          'The host reaches 87 °C at 90% CPU usage. The table below breaks down CPU usage by virtual machine and container.',
          'De host bereikt 87 °C bij een CPU-belasting van 90%. De tabel onder de grafiek toont het CPU-gebruik per virtuele machine en container.',
        ),
      },
      {
        src: '/screenshots/peerlab-storage.webp',
        label: 'Storage history',
        labelNl: 'Schijfgebruik',
        alt: t(
          'A 30-day disk usage chart with a repeating sawtooth pattern.',
          'Een grafiek van het schijfgebruik over 30 dagen met een herkenbaar zaagtandpatroon.',
        ),
        caption: t(
          'Some space frees up each day, yet disk usage climbs from 69% to 73% over the month.',
          'Elke dag komt er wat ruimte vrij. Toch stijgt het schijfgebruik in een maand van 69% naar 73%.',
        ),
      },
      {
        src: '/screenshots/peerlab-backups.webp',
        label: 'Backup checks',
        labelNl: 'Back-ups controleren',
        alt: t(
          'Backup history for virtual machines and containers, including retention and restore tests.',
          'Overzicht van back-ups van virtuele machines en containers, met bewaartermijnen en hersteltests.',
        ),
        caption: t(
          'Two guests fall short of the seven required backups. One has three and the other has none. A separate column shows the last successful restore test.',
          'Voor twee machines ontbreken back-ups. De ene heeft er drie van de vereiste zeven, de andere geen. Een aparte kolom toont de laatste geslaagde hersteltest.',
        ),
      },
    ],
  },
  {
    name: 'Thuis',
    image: 'thuis',
    description: t(
      'Thuis turns a 3D model of a house into a Home Assistant dashboard. Selecting a room brings up its lighting, heating and music controls.',
      'Thuis koppelt een 3D-model van de woning aan Home Assistant. Een tik op een kamer opent de bediening voor verlichting, verwarming en muziek.',
    ),
    detail: t(
      'The WebGL renderer adjusts light and shadows to the time of day. The roof and garden change with the weather. The readings in this demo are simulated.',
      'De WebGL-renderer stemt licht en schaduw af op het tijdstip. Het dak en de tuin veranderen mee met het weer. De meetwaarden in deze demo zijn gesimuleerd.',
    ),
    stack: 'React / WebGL 2 / Home Assistant',
    screenshots: [
      {
        src: '/screenshots/thuis-winter.webp',
        label: '3D winter render',
        labelNl: '3D-model in de winter',
        alt: t(
          'A 3D view of a brick house at dusk with snow on the roof and warm light in the windows.',
          'Een bakstenen huis in de schemering, met sneeuw op het dak en warm licht achter de ramen.',
        ),
        caption: t(
          'A simulated snow shower dusts the roof tiles and solar panels as daylight fades.',
          'In de avondschemering laat een gesimuleerde sneeuwbui een dun laagje sneeuw achter op de dakpannen en zonnepanelen.',
        ),
      },
      {
        src: '/screenshots/thuis-daylight.webp',
        label: '3D dashboard',
        labelNl: '3D-dashboard',
        alt: t(
          'The same house in daylight, with floor controls on the left and Home Assistant shortcuts on the right.',
          'Hetzelfde huis bij daglicht, met de verdiepingen links en snelkoppelingen naar Home Assistant rechts.',
        ),
        caption: t(
          'Rotate the house or zoom in for a closer look. Selecting a floor opens the controls for the rooms on that level.',
          'Draai de woning of zoom in voor meer detail. Kies een verdieping om de bediening per kamer te openen.',
        ),
      },
      {
        src: '/screenshots/thuis-heating-zones.webp',
        label: 'Heating zones',
        labelNl: 'Verwarmingszones',
        alt: t(
          'Six heating zones with current and target temperatures and a temporary setting for the living area.',
          'Zes verwarmingszones met de huidige en gewenste temperatuur en een tijdelijke instelling voor de leefruimte.',
        ),
        caption: t(
          'The kitchen, dining room and living room share one heating zone. The temporary setting raises the target to 21.5 °C for 90 minutes.',
          'De keuken, eetkamer en woonkamer vormen één verwarmingszone. De thermostaat staat voor de komende 90 minuten op 21,5 °C.',
        ),
      },
      {
        src: '/screenshots/thuis-room-lights.webp',
        label: 'Room lighting',
        labelNl: 'Verlichting per kamer',
        alt: t(
          'Five rooms with lights on, plus dimmers and individual bulb switches for the living room.',
          'In vijf kamers brandt licht. Voor de woonkamer zie je dimmers en schakelaars per lamp.',
        ),
        caption: t(
          'The filter shows only rooms with lights on. The same panel can dim an entire floor or switch off one lamp by the sofa.',
          'Het filter toont alleen kamers waar nog licht brandt. Via hetzelfde paneel dim je een hele verdieping of schakel je één lamp naast de zetel uit.',
        ),
      },
      {
        src: '/screenshots/thuis-media.webp',
        label: 'Multiroom audio',
        labelNl: 'Muziek in meerdere kamers',
        alt: t(
          'A media player with a group volume slider and separate controls for two speakers.',
          'Een mediaspeler met een gezamenlijke volumeregelaar en aparte bediening voor twee luidsprekers.',
        ),
        caption: t(
          'Both speakers play the same track at different volumes. The dining room speaker is at 32% and the portable speaker at 18%.',
          'Beide luidsprekers spelen hetzelfde nummer. Het volume staat in de eetkamer op 32% en op de draagbare luidspreker op 18%.',
        ),
      },
      {
        src: '/screenshots/thuis-energy.webp',
        label: 'Energy use',
        labelNl: 'Energieverbruik',
        alt: t(
          'The last 15 minutes of power demand alongside seven days of energy use and estimated costs.',
          'Het vermogen van het laatste kwartier naast het energieverbruik en de geschatte kosten van de voorbije zeven dagen.',
        ),
        caption: t(
          'The solar panels generate more power than the house needs. The weekly view shows how much energy went back to the grid.',
          'De zonnepanelen leveren meer stroom dan de woning verbruikt. Het weekoverzicht toont hoeveel stroom er terug naar het net ging.',
        ),
      },
    ],
  },
  {
    name: 'Notebook Runner',
    image: 'notebook-runner',
    orientation: 'portrait',
    description: t(
      'A stick figure races across a notebook while a hand erases the ink line ahead. Tap to jump over the gaps and dodge the eraser.',
      'Een stokmannetje rent door een schrift. Een hand wist de lijn vlak voor zijn voeten uit. Tik om over de gaten te springen en de gom te ontwijken.',
    ),
    detail: t(
      'The gaps and the timing of the eraser change with every run. The game works offline and saves the longest distance on the device.',
      'Bij elke poging verschijnen de gaten op andere plaatsen en komt de gom op andere momenten in beeld. Het spel werkt offline en bewaart de beste afstand op het toestel.',
    ),
    stack: 'Unity / Android / iOS',
    screenshots: [
      {
        src: '/screenshots/notebook-runner-eraser.webp',
        label: 'The eraser',
        labelNl: 'De gom',
        alt: t(
          'At 7 metres, a hand rubs out the line just ahead of the runner on squared paper.',
          'Na 7 meter wist een hand de lijn vlak voor het lopende mannetje uit op ruitjespapier.',
        ),
        caption: t(
          'The gap grows as the hand moves towards the runner. The eraser itself is an obstacle too.',
          'Het gat wordt groter naarmate de hand dichterbij komt. Ook de gom zelf is een obstakel.',
        ),
      },
      {
        src: '/screenshots/notebook-runner-jump.webp',
        label: 'Jump',
        labelNl: 'Sprong',
        alt: t(
          'The runner jumps above the eraser as the distance counter reaches 9 metres.',
          'Het mannetje springt over de gom terwijl de teller 9 meter aangeeft.',
        ),
        caption: t(
          'One tap starts the jump. Timing the takeoff determines where the runner lands.',
          'Eén tik volstaat om te springen. Het moment van afzetten bepaalt waar het mannetje landt.',
        ),
      },
      {
        src: '/screenshots/notebook-runner-gap.webp',
        label: 'Crossing a gap',
        labelNl: 'Over het gat',
        alt: t(
          'At 61 metres the runner is in midair, with the ink line starting again just ahead.',
          'Bij 61 meter hangt het mannetje in de lucht. Een eindje verder begint de inktlijn weer.',
        ),
        caption: t(
          'The hand has moved off the page. A few eraser crumbs mark the gap that remains.',
          'De hand is uit beeld. Een paar kruimels van de gom verraden waar de lijn is uitgewist.',
        ),
      },
      {
        src: '/screenshots/notebook-runner-record.webp',
        label: 'Best distance',
        labelNl: 'Beste afstand',
        alt: t(
          'The end screen shows a best distance of 94 metres and a Retry button.',
          'Het eindscherm toont een record van 94 meter en een knop om opnieuw te spelen.',
        ),
        caption: t(
          'This run ends at 94 metres. A tap on Retry starts the next attempt.',
          'Deze poging eindigt na 94 meter. Met één tik op Retry begint de volgende.',
        ),
      },
      {
        src: '/screenshots/notebook-runner-menu.webp',
        label: 'Start screen',
        labelNl: 'Startscherm',
        alt: t(
          'The Notebook Runner title, best distance and two hand-drawn buttons above the starting line.',
          'De titel Notebook Runner, de beste afstand en twee getekende knoppen boven de startlijn.',
        ),
        caption: t(
          'The menu sits on the same sheet of paper as the game. Play starts a run without signing in.',
          'Het menu staat op hetzelfde blad als het spel. Met Play start de eerste poging zonder aanmelding.',
        ),
      },
    ],
    links: [
      {
        label: 'View on Google Play',
        labelNl: 'Bekijk op Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.thomaspeire.notebookrunner',
        icon: '/google-play.svg',
      },
    ],
  },
];

const getExperiments = (t: Translate) => [
  {
    name: '.NET Aspire demo',
    href: 'https://github.com/ThomasPeire/aspire-demo/blob/main/AspireMigrationDemoGuide.md',
    description: t(
      'A guide to moving a .NET app from Docker Compose to Aspire, one service at a time.',
      'Een .NET-app verhuist stap voor stap van Docker Compose naar Aspire.',
    ),
  },
  {
    name: 'Semantic Kernel lab',
    href: 'https://github.com/ThomasPeire/semantickernel_playground',
    description: t(
      'A chatbot that calls C# functions to find unpaid invoices and draft payment reminders.',
      'Een chatbot die met C#-functies openstaande facturen opzoekt en herinneringen opstelt.',
    ),
  },
];

const Projects = () => {
  const t = useTranslate();
  const projects = getProjects(t);
  const experiments = getExperiments(t);

  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">{t('Selected projects', 'Uitgelichte projecten')}</h2>
        <a className="github-link" href="https://github.com/ThomasPeire?tab=repositories" data-umami-event="GitHub">
          {t('More on GitHub', 'Meer op GitHub')} <ArrowUpRight size={18} aria-hidden="true" />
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
                  <span className="screenshot-count">
                    <Images size={17} aria-hidden="true" /> {project.screenshots.length} <span>screenshots</span>
                  </span>
                </button>
              </ProjectGallery>
            </h3>
            <p>{project.description}</p>
            <div className="project-meta">
              <span className="mono">{project.stack}</span>
              {project.links?.map(({ href, label, labelNl, icon }) => icon && (
                <a
                  key={href}
                  className="project-shortcut"
                  href={href}
                  title={t(label, labelNl)}
                  data-umami-event={label}
                  data-umami-event-project={project.name}
                >
                  <img src={icon} width="20" height="20" alt={t(label, labelNl)} />
                </a>
              ))}
            </div>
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
};

export default Projects;
