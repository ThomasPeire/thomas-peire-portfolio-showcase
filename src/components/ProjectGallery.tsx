import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useState, type ReactElement } from 'react';

type Screenshot = {
  src: string;
  label: string;
  alt: string;
  caption: string;
};

export type Project = {
  name: string;
  description: string;
  detail: string;
  stack: string;
  screenshots: Screenshot[];
  links?: { label: string; href: string }[];
};

function GalleryContent({ project }: { project: Project }) {
  const { name, detail, screenshots, links } = project;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const { src, alt } = screenshots[index];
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
      onKeyDown={event => {
        if (zoomed || count === 1) return;
        if (event.key === 'ArrowLeft') show(index - 1);
        if (event.key === 'ArrowRight') show(index + 1);
      }}
    >
      <div className="gallery-header">
        <Dialog.Title>{name}</Dialog.Title>
        <Dialog.Close aria-label="Close gallery"><X size={22} /></Dialog.Close>
      </div>
      <Dialog.Description>{detail}</Dialog.Description>
      <div className="gallery-frame" data-zoomed={zoomed}>
        <button
          type="button"
          className="gallery-image"
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          onClick={() => setZoomed(!zoomed)}
        >
          <img key={src} src={src} alt={alt} />
          <ZoomIcon size={19} aria-hidden="true" />
        </button>
      </div>
      {count > 1 && (
        <div className="gallery-steps" role="group" aria-label="Choose a screenshot">
          <button type="button" aria-label="Previous screenshot" onClick={() => show(index - 1)}>
            <ArrowLeft size={18} />
          </button>
          {screenshots.map((shot, position) => (
            <button
              key={shot.src}
              type="button"
              className="gallery-thumb"
              aria-pressed={index === position}
              aria-label={shot.label}
              title={shot.label}
              onClick={() => show(position)}
            >
              <img src={shot.src} alt="" />
            </button>
          ))}
          <button type="button" aria-label="Next screenshot" onClick={() => show(index + 1)}>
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
      {links && (
        <div className="gallery-links">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              data-umami-event={href.startsWith('https://github.com/') ? 'GitHub' : label}
              data-umami-event-project={name}
            >
              {label} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </Dialog.Content>
  );
}

export default function ProjectGallery({ project, children }: { project: Project; children: ReactElement }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        asChild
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
