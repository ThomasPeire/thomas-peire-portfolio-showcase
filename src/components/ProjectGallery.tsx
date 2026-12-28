import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useHydrated } from '@/hooks/use-hydrated';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTranslate } from '@/lib/language';

// Keep the original names and labels stable for analytics in both languages.
type GalleryLabel = {
  label: string;
  labelNl: string;
};

type Screenshot = GalleryLabel & {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  name: string;
  title?: string;
  description: string;
  detail: string;
  stack: string;
  orientation?: 'portrait' | 'landscape';
  screenshots: Screenshot[];
  links?: (GalleryLabel & { href: string; shortcut: string; icon?: string })[];
};

export function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const t = useTranslate();

  return (
    <div className={compact ? 'project-shortcuts' : 'gallery-links'}>
      {project.links?.map(({ label, labelNl, shortcut, href, icon }) => (
        <a
          key={href}
          href={href}
          data-umami-event={href.startsWith('https://github.com/') ? 'GitHub' : label}
          data-umami-event-project={project.name}
        >
          {icon && <img src={icon} width="18" height="18" alt="" />}
          {compact ? shortcut : t(label, labelNl)} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function GalleryContent({ project }: { project: Project }) {
  const t = useTranslate();
  const { name, detail, screenshots } = project;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const { src, alt } = screenshots[index];
  const mobile = useIsMobile();
  const preview = !zoomed && (mobile || project.orientation === 'portrait');
  const count = screenshots.length;
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;

  function show(next: number) {
    const position = (next + count) % count;
    setIndex(position);
    setZoomed(false);
    if (position !== index) {
      window.umami?.track('View screenshot', { project: name, screenshot: screenshots[position].label });
    }
  }

  return (
    <Dialog.Content
      className="portfolio gallery"
      data-orientation={project.orientation}
      onKeyDown={event => {
        if (zoomed || count === 1) return;
        if (event.key === 'ArrowLeft') show(index - 1);
        if (event.key === 'ArrowRight') show(index + 1);
      }}
    >
      <div className="gallery-header">
        <Dialog.Title>{project.title ?? name}</Dialog.Title>
        <Dialog.Close aria-label={t('Close gallery', 'Galerij sluiten')}><X size={22} /></Dialog.Close>
      </div>
      <Dialog.Description>{detail}</Dialog.Description>
      <div className="gallery-frame" data-zoomed={zoomed}>
        <button
          type="button"
          className="gallery-image"
          aria-label={zoomed ? t('Zoom out', 'Uitzoomen') : t('Zoom in', 'Inzoomen')}
          onPointerDown={event => {
            swiped.current = false;
            swipeStart.current = !zoomed && event.isPrimary && event.pointerType === 'touch'
              ? { x: event.clientX, y: event.clientY }
              : null;
          }}
          onPointerCancel={() => { swipeStart.current = null; }}
          onPointerUp={event => {
            const start = swipeStart.current;
            swipeStart.current = null;
            if (!start || count < 2) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            swiped.current = true;
            show(index + (dx < 0 ? 1 : -1));
          }}
          onClick={event => {
            // Some browsers also send a click at the end of a swipe.
            if (!swiped.current || event.detail === 0) setZoomed(!zoomed);
          }}
        >
          <img key={src} src={preview ? `/previews${src}` : src} alt={alt} />
          <ZoomIcon size={19} aria-hidden="true" />
        </button>
      </div>
      {count > 1 && (
        <div className="gallery-steps" role="group" aria-label={t('Choose a screenshot', 'Kies een screenshot')}>
          <button type="button" aria-label={t('Previous screenshot', 'Vorig screenshot')} onClick={() => show(index - 1)}>
            <ArrowLeft size={18} />
          </button>
          {screenshots.map((shot, position) => (
            <button
              key={shot.src}
              type="button"
              className="gallery-thumb"
              aria-pressed={index === position}
              aria-label={t(shot.label, shot.labelNl)}
              title={t(shot.label, shot.labelNl)}
              onClick={() => show(position)}
            >
              <img src={`/thumbs${shot.src}`} alt="" />
            </button>
          ))}
          <button type="button" aria-label={t('Next screenshot', 'Volgend screenshot')} onClick={() => show(index + 1)}>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
      <div className="gallery-footer" aria-live="polite" aria-atomic="true">
        {count > 1 && <span className="mono">{index + 1} / {count}</span>}
        <div className="gallery-captions">
          {screenshots.map((shot, position) => (
            <span key={shot.src} aria-hidden={position !== index}>
              <span className="sr-only">{shot.alt} </span>{shot.caption}
            </span>
          ))}
        </div>
      </div>
      {project.links && <ProjectLinks project={project} />}
    </Dialog.Content>
  );
}

export default function ProjectGallery({ project, children }: { project: Project; children: ReactElement }) {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const syncGallery = () => setOpen(history.state?.portfolioGallery === project.name);
    syncGallery();
    window.addEventListener('popstate', syncGallery);
    return () => window.removeEventListener('popstate', syncGallery);
  }, [project.name]);

  function changeOpen(next: boolean) {
    // Keep the underlying section URL and use one history entry per gallery visit.
    if (next) {
      history.pushState({ ...history.state, portfolioGallery: project.name }, '');
    } else if (history.state?.portfolioGallery === project.name) {
      history.back();
    }
    setOpen(next);
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        asChild
        disabled={!hydrated}
        data-umami-event="Open project"
        data-umami-event-project={project.name}
        data-umami-event-screenshot={project.screenshots[0].label}
      >
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="gallery-overlay">
          <GalleryContent project={project} />
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
