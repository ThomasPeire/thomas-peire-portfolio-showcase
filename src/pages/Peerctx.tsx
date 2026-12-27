import { ArrowLeft, ArrowUpRight, Check, FileCode2, GitBranch, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { useHydrated } from '@/hooks/use-hydrated';
import { portfolioPaths, useTranslate } from '@/lib/language';
import { peerctxHeadline, peerctxRepository } from '@/lib/peerctx';
import './peerctx.css';

const files = [
  { agent: 'Codex', path: '~/.codex/AGENTS.md' },
  { agent: 'Claude Code', path: '~/.claude/CLAUDE.md' },
  { agent: 'Antigravity', path: '~/.gemini/AGENTS.md' },
];

// These are the instruction-file rows from two isolated runs of peerctx 0.14.0.
function SyncResults() {
  const t = useTranslate();
  const hydrated = useHydrated();
  const [edited, setEdited] = useState(false);

  return (
    <figure className="sync-results">
      <figcaption className="mono">peerctx status <span>/</span> v0.14.0</figcaption>
      <label className="sync-toggle" hidden={!hydrated}>
        <input type="checkbox" role="switch" checked={edited} onChange={event => setEdited(event.target.checked)} />
        {t('Local edit in CLAUDE.md', 'Lokale wijziging in CLAUDE.md')}
      </label>
      <ul>
        {files.map(({ agent, path }) => {
          const conflict = edited && agent === 'Claude Code';
          const Icon = conflict ? TriangleAlert : Check;
          return (
            <li key={agent}>
              <span>{agent}</span>
              <code>{path}</code>
              <span className={conflict ? 'sync-conflict' : 'sync-ok'} lang="en">
                <Icon size={16} aria-hidden="true" />
                {conflict ? 'conflict' : 'up to date'}
              </span>
            </li>
          );
        })}
      </ul>
      <p role="status">
        {edited ? t(
          'Two files updated. The local edit in CLAUDE.md stayed intact.',
          'Twee bestanden bijgewerkt. De lokale wijziging in CLAUDE.md bleef behouden.',
        ) : t(
          'The new rule appeared in all three files.',
          'De nieuwe regel stond in alle drie de bestanden.',
        )}
      </p>
    </figure>
  );
}

export default function Peerctx() {
  const t = useTranslate();
  const home = t(portfolioPaths.en, portfolioPaths.nl);

  return (
    <article className="peerctx-case" aria-labelledby="case-title">
      <header className="case-hero">
        <div>
          <div className="case-kicker mono">
            <GitBranch size={18} aria-hidden="true" /> peerctx <span>/</span> {t('Case study', 'Casestudy')}
          </div>
          <h1 id="case-title">
            {peerctxHeadline(t)}<span className="period">.</span>
          </h1>
          <p>{t(
            'peerctx is an open-source Rust CLI that syncs instructions and skills across Codex, Claude Code and Antigravity. One edit to a Markdown file in Git can update all three.',
            'peerctx is een opensourcetool in Rust die instructies en skills voor Codex, Claude Code en Antigravity synchroniseert. Eén wijziging in een Markdown-bestand in Git volstaat voor alle drie.',
          )}</p>
          <div className="case-author">
            <a href={home + '#about'} rel="author">Thomas Peire</a>
            <span>{t('Design and development', 'Ontwerp en ontwikkeling')}</span>
          </div>
        </div>
        <img src="/projects/peerctx.webp" alt="" width="900" height="600" />
      </header>

      <section className="case-section" id="rule">
        <div className="case-copy">
          <h2>{t('A test that passes too soon', 'Een test die te vroeg slaagt')}</h2>
          <p>{t(
            'Suppose a checkout accepts the same discount code twice. A test that applies it once will pass even with the bug still there. A useful regression test applies it twice and checks that the customer gets one discount.',
            'Stel dat een webshop twee keer korting geeft als je dezelfde code opnieuw invoert. Een test die de code maar één keer invoert, slaagt ook als de fout er nog in zit.',
          )}</p>
          <p>{t(
            '“Add tests” becomes “write a test that fails before the fix.” Edit only the Codex instructions and the other two agents still read the old rule.',
            'Daarom wordt ‘Voeg tests toe’ concreter. Schrijf bij elke bugfix een test die de fout eerst aantoont. Hier voert de test de code twee keer in en verwacht hij één korting. Pas je de afspraak alleen aan voor Codex, dan lezen de andere assistenten nog de oude versie.',
          )}</p>
        </div>
        <figure className="rule-diff">
          <figcaption><FileCode2 size={18} aria-hidden="true" />context/10-tests.md</figcaption>
          <code lang="en">
            <del><span aria-hidden="true">-</span>Add tests.</del>
            <ins><span aria-hidden="true">+</span>For every bug fix, add a test that fails before the fix.</ins>
          </code>
        </figure>
      </section>

      <section className="case-section" id="sync">
        <div className="case-copy">
          <h2>{t('What if someone edits a file?', 'Wat mag peerctx overschrijven?')}</h2>
          <p>{t(
            'Codex and Antigravity each read their own AGENTS.md. Claude Code reads CLAUDE.md. Git brings the rules to each computer, where ',
            'Codex en Antigravity lezen elk hun eigen AGENTS.md. Claude Code leest CLAUDE.md. Git brengt de regels naar elke computer. Daar maakt ',
          )}<code>peerctx sync</code>{t(
            ' generates all three files. Each agent can use its existing way of loading instructions.',
            ' de drie bestanden aan. Zo kan elke assistent de instructies op zijn vertrouwde manier inlezen.',
          )}</p>
          <p>{t(
            'How can the tool tell if a developer edited one of those files? It records a hash each time it writes a file and checks that hash before replacing it.',
            'Hoe weet de tool of iemand intussen een bestand heeft aangepast? Bij het schrijven bewaart peerctx een hash van de inhoud. Vóór de volgende update controleert het of die nog klopt.',
          )}</p>
          <p>{t(
            'In the first Linux test, the new rule reached all three files. In a second run with the same setup, someone had edited ',
            'In een eerste Linux-test kregen alle drie de bestanden de nieuwe regel. In een tweede test was ',
          )}<code>CLAUDE.md</code>{t(
            ' by hand. The sync reported a conflict, preserved that file byte for byte and updated the other two.',
            ' met de hand aangepast. peerctx meldde een conflict, liet dat bestand byte voor byte intact en werkte de andere twee bij.',
          )}</p>
          <a className="case-source" href="https://github.com/ThomasPeire/peerctx/blob/v0.14.0/crates/peerctx/src/sync.rs#L154-L220"
            data-umami-event="GitHub" data-umami-event-project="peerctx">
            {t('Read the sync logic in Rust', 'Bekijk de synchronisatielogica in Rust')} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <SyncResults />
      </section>

      <section className="case-section" id="result">
        <div className="case-copy">
          <h2>{t('Which rules belong to the shop?', 'Welke regel hoort bij de webshop?')}</h2>
          <p>{t(
            'The regression test rule applies to every project. The limit of one discount per code belongs to the shop. To keep it there, peerctx matches the repository by its Git remote URL.',
            'De afspraak over regressietests geldt voor elk project. De beperking van één korting per code hoort bij de webshop. Daarom koppelt peerctx die extra regel aan de URL van de Git-remote.',
          )}</p>
          <p>{t(
            'In a test with a shop and an inventory app, only the shop received the discount rule. The team’s own ',
            'In een proef met een webshop en een voorraadapp kreeg alleen de webshop de kortingsregel. Het bestand ',
          )}<code>AGENTS.md</code>{t(
            ' stayed untouched in both repositories.',
            ' van het team bleef in beide repo’s ongewijzigd.',
          )}</p>
          <a className="case-source" href="https://peerctx.thomaspeire.be/scopes/"
            data-umami-event="Read the docs" data-umami-event-project="peerctx">
            {t('How project rules work', 'Zo werken projectregels')} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="case-copy">
          <h2>{t('What stays private?', 'Wat blijft privé?')}</h2>
          <p>{t(
            'The sync tests used a work profile. A sample note marked ',
            'Voor de synchronisatietests gold een werkprofiel. Een voorbeeldnotitie met het label ',
          )}<code>private</code>{t(
            ' stayed out of all three instruction files. The note was still in the local Git checkout.',
            ' bleef uit alle drie de instructiebestanden. De notitie stond wel in de lokale Git-kopie.',
          )}</p>
          <p>{t(
            'If personal notes must stay off a work laptop entirely, use a separate repository with only approved files and a clean Git history.',
            'Mogen persoonlijke notities helemaal niet op een werklaptop staan? Gebruik dan een aparte repo met alleen goedgekeurde bestanden en een schone Git-geschiedenis.',
          )}</p>
          <a className="case-source" href="https://peerctx.thomaspeire.be/guides/work-laptop/"
            data-umami-event="Read the docs" data-umami-event-project="peerctx">
            {t('Work laptop setup', 'Werklaptop instellen')} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="case-links">
        <a href={home + '#peerctx'}><ArrowLeft size={18} aria-hidden="true" /> {t('Back to projects', 'Terug naar projecten')}</a>
        <a href={peerctxRepository} data-umami-event="GitHub" data-umami-event-project="peerctx">
          GitHub <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a className="project-button" href="https://peerctx.thomaspeire.be/getting-started/"
          data-umami-event="Read the docs" data-umami-event-project="peerctx">
          {t('Try peerctx', 'Probeer peerctx')} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
